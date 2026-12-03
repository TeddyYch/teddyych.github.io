export interface Expense {
  amount: string;
  receipt: boolean;
  exception: boolean;
}

export interface Policy {
  receiptFrom: string;
  financeFrom: string;
}

export const defaultPolicy: Policy = { receiptFrom: "200", financeFrom: "2000" };
export const initialExpense: Expense = { amount: "680", receipt: true, exception: false };

export const outcomes = {
  invalid: "Fix input",
  returned: "Return for receipt",
  exception: "Exception review",
  finance: "Finance review",
  manager: "Manager review",
} as const;

export type Outcome = keyof typeof outcomes;
type RuleId = "validate" | "receipt" | "exception" | "limit" | "standard";
interface Rule {
  id: RuleId;
  label: string;
  criterion: string;
  outcome: Outcome;
}

export const rules: Rule[] = [
  { id: "validate", label: "Validate inputs", criterion: "Amounts and thresholds must be positive HKD values up to 999,999.99 with at most two decimal places. Both flags must be boolean.", outcome: "invalid" },
  { id: "receipt", label: "Check evidence", criterion: "At or above the receipt threshold, return a claim without a receipt before considering approval.", outcome: "returned" },
  { id: "exception", label: "Check exception", criterion: "With evidence requirements satisfied, a declared policy exception goes to a reviewer even if the finance threshold is reached.", outcome: "exception" },
  { id: "limit", label: "Check authority", criterion: "Route a compliant claim to finance when its amount meets or exceeds the finance threshold.", outcome: "finance" },
  { id: "standard", label: "Standard route", criterion: "Send any remaining valid claim to its manager for review.", outcome: "manager" },
];

export interface Evaluation {
  rule: RuleId;
  triggered: boolean;
  reason: string;
}

function cents(value: string): number | undefined {
  if (typeof value !== "string" || !/^\d{1,6}(?:\.\d{1,2})?$/.test(value.trim())) return;
  const [whole, fraction = ""] = value.trim().split(".");
  const total = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  return total > 0 ? total : undefined;
}

export function evaluateExpense(request: Expense, policy: Policy) {
  const amount = cents(request.amount);
  const receiptFrom = cents(policy.receiptFrom);
  const financeFrom = cents(policy.financeFrom);
  const errors: Partial<Record<keyof Expense | keyof Policy, string>> = {};
  const moneyError = "Enter HK$0.01–999,999.99 with up to two decimal places.";
  if (amount === undefined) errors.amount = moneyError;
  if (receiptFrom === undefined) errors.receiptFrom = moneyError;
  if (financeFrom === undefined) errors.financeFrom = moneyError;
  if (typeof request.receipt !== "boolean") errors.receipt = "Choose a receipt status.";
  if (typeof request.exception !== "boolean") errors.exception = "Choose an exception status.";

  const decisions: Record<RuleId, () => [boolean, string]> = {
    validate: () => [Object.keys(errors).length > 0, Object.keys(errors).length ? "Invalid fields: " + Object.keys(errors).join(", ") : "Request and policy values are valid."],
    receipt: () => [amount! >= receiptFrom! && !request.receipt, request.receipt ? "Supporting receipt supplied." : `No receipt supplied. Claim HK$${request.amount}, receipt required from HK$${policy.receiptFrom}.`],
    exception: () => [request.exception, request.exception ? "Claimant declared a policy exception." : "No policy exception declared."],
    limit: () => [amount! >= financeFrom!, `Claim HK$${request.amount} is ${amount! >= financeFrom! ? "at or above" : "below"} the HK$${policy.financeFrom} finance threshold.`],
    standard: () => [true, "All preceding checks cleared. Manager review is required."],
  };
  const trace: Evaluation[] = [];
  for (const rule of rules) {
    const [triggered, reason] = decisions[rule.id]();
    trace.push({ rule: rule.id, triggered, reason });
    if (triggered) return { outcome: rule.outcome, trace, errors };
  }
  throw new Error("Expense policy requires a terminal route.");
}

export const scenarios: { name: string; request: Expense }[] = [
  { name: "Office supplies", request: initialExpense },
  { name: "Lost receipt", request: { amount: "240", receipt: false, exception: false } },
  { name: "Equipment order", request: { amount: "3250", receipt: true, exception: false } },
  { name: "Policy exception", request: { amount: "2600", receipt: true, exception: true } },
];
