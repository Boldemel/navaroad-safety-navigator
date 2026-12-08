import { expect, mock, test } from "bun:test";

// Run separately from chat-route.test.js: its database module mocks differ.
mock.module("@tanstack/react-start", () => ({ createServerFn: () => {
  const builder = { middleware: () => builder, handler: fn => fn };
  return builder;
} }));
mock.module("@/integrations/supabase/auth-middleware", () => ({ requireSupabaseAuth: {} }));

test("dashboard scopes all 17 company queries and preserves empty-company zeros", async () => {
  const queries = [];
  const db = {
    rpc: async (name, args) => {
      expect(name).toBe("company_truck_units");
      expect(args).toEqual({ _company: "selected-company" });
      return { data: [], error: null };
    },
    from: table => {
      const filters = [];
      const query = {
        select: () => query,
        eq: (key, value) => { filters.push([key, value]); return query; },
        is: () => query, gte: () => query, neq: () => query,
        order: () => query, limit: () => query,
        maybeSingle: async () => ({ data: { company_id: "selected-company" } }),
        then: resolve => {
          if (table !== "alerts") {
            queries.push(table);
            expect(filters).toContainEqual(["company_id", "selected-company"]);
          }
          // A multi-company caller could see this foreign record without a filter.
          const scoped = filters.some(([key, value]) => key === "company_id" && value === "selected-company");
          return Promise.resolve({ data: scoped || table === "alerts" ? [] : [{ gross_revenue_usd: 9999 }], count: 0 }).then(resolve);
        },
      };
      return query;
    },
  };
  const { getHomeDashboard } = await import("./home-dashboard.functions.ts");
  const result = await getHomeDashboard({ context: { supabase: db, userId: "multi-company-caller" } });
  expect(queries).toHaveLength(17);
  expect(result.companyId).toBe("selected-company");
  expect(result.financial.revenueToday).toBe(0);
  expect(result.financial.settlementTotal30d).toBe(0);
  expect(result.fleet.activeTrucks).toBe(0);
  expect(result.recentLoads).toEqual([]);
  expect(result.performance7d.revenue).toEqual([0, 0, 0, 0, 0, 0, 0]);
});