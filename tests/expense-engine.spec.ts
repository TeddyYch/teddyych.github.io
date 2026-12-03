import { expect, test } from "@playwright/test";
import { cases, runCase } from "../src/lib/expense-cases";
import { defaultPolicy, evaluateExpense, initialExpense, rules } from "../src/lib/expense-engine";

for (const example of cases) {
  test(example.name, () => {
    const { response } = runCase(example);
    expect(response.outcome).toBe(example.expected);
    const terminal = rules.findIndex(rule => rule.outcome === example.expected);
    expect(response.trace.map(step => step.rule)).toEqual(rules.slice(0, terminal + 1).map(rule => rule.id));
    expect(response.trace.filter(step => step.triggered)).toEqual([response.trace[terminal]]);
  });
}

test("reports every invalid field and short-circuits routing", () => {
  const response = evaluateExpense({ ...initialExpense, amount: "Infinity" }, { receiptFrom: "", financeFrom: "1e4" });
  expect(Object.keys(response.errors).sort()).toEqual(["amount", "financeFrom", "receiptFrom"]);
  expect(response.trace).toHaveLength(1);
});

test("rejects malformed runtime flags", () => {
  const response = evaluateExpense({ ...initialExpense, receipt: null, exception: "true" } as unknown as typeof initialExpense, defaultPolicy);
  expect(response.errors).toHaveProperty("receipt");
  expect(response.errors).toHaveProperty("exception");
  expect(response.outcome).toBe("invalid");
});
