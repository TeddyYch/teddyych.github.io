import { defaultPolicy, evaluateExpense, initialExpense, type Expense, type Outcome, type Policy } from "./expense-engine";

interface Case {
  name: string;
  request?: Partial<Expense>;
  policy?: Partial<Policy>;
  expected: Outcome;
}

export const financeBoundary: Case = {
  name: "Finance boundary minus one cent",
  request: { amount: "1999.99" },
  expected: "manager",
};

export const cases: Case[] = [
  { name: "Routine claim", expected: "manager" },
  { name: "One cent below receipt threshold", request: { amount: "199.99", receipt: false }, expected: "manager" },
  { name: "Missing receipt at threshold", request: { amount: "200", receipt: false }, expected: "returned" },
  financeBoundary,
  { name: "Finance threshold inclusive", request: { amount: "2000" }, expected: "finance" },
  { name: "Exception precedes finance", request: { amount: "2200", exception: true }, expected: "exception" },
  { name: "Missing evidence precedes exception", request: { receipt: false, exception: true }, expected: "returned" },
  { name: "Smallest valid amount", request: { amount: "0.01" }, expected: "manager" },
  { name: "Maximum amount", request: { amount: "999999.99" }, expected: "finance" },
  { name: "Above maximum", request: { amount: "1000000" }, expected: "invalid" },
  { name: "Zero amount", request: { amount: "0" }, expected: "invalid" },
  { name: "Negative claim", request: { amount: "-1" }, expected: "invalid" },
  { name: "Blank amount", request: { amount: "" }, expected: "invalid" },
  { name: "Fractional cent", request: { amount: "1.001" }, expected: "invalid" },
  { name: "Non-numeric threshold", policy: { receiptFrom: "NaN" }, expected: "invalid" },
  { name: "Zero finance threshold", policy: { financeFrom: "0" }, expected: "invalid" },
  { name: "Custom finance limit", policy: { financeFrom: "600" }, expected: "finance" },
];

export function runCase(example: Case) {
  const request = { ...initialExpense, ...example.request };
  const policy = { ...defaultPolicy, ...example.policy };
  const response = evaluateExpense(request, policy);
  return { request, policy, response, passed: response.outcome === example.expected };
}
