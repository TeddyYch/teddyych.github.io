import { useState, type CSSProperties } from "react";
import { ArrowDown, Check, CornerDownRight, GitBranch, Play, RotateCcw, Terminal } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cases, runCase } from "@/lib/expense-cases";
import { defaultPolicy, evaluateExpense, initialExpense, outcomes, rules, scenarios } from "@/lib/expense-engine";
import "./systems-lab.css";

const views = ["Workflow", "Business rules", "JSON", "Acceptance criteria", "Test cases"];

function MoneyInput({ label, value, change, error, id }: {
  label: string; value: string; change: (value: string) => void; error?: string; id: string;
}) {
  return <div className="lab-field">
    <label htmlFor={id}>{label}</label>
    <div className="lab-money"><span>HK$</span><input id={id} inputMode="decimal" autoComplete="off" value={value}
      aria-invalid={Boolean(error)} aria-describedby={error ? id + "-error" : undefined}
      onChange={e => change(e.target.value)} /></div>
    {error && <small id={id + "-error"} className="lab-error">{error}</small>}
  </div>;
}

export default function SystemsLab() {
  const [request, setRequest] = useState(initialExpense);
  const [policy, setPolicy] = useState(defaultPolicy);
  const [view, setView] = useState("Workflow");
  const [selected, select] = useState<string | null>(null);
  const [replay, setReplay] = useState(0);
  const [testResults, setTestResults] = useState<ReturnType<typeof runCase>[] | null>(null);
  const result = evaluateExpense(request, policy);
  const last = result.trace[result.trace.length - 1];
  const inspected = rules.find(rule => rule.id === (selected || last.rule))!;
  const evaluation = result.trace.find(step => step.rule === inspected.id);
  const executionKey = JSON.stringify([request, policy, replay]);
  const payloads = [
    { label: "Request and policy", value: { request, policy, currency: "HKD" } },
    { label: "Engine response", value: result },
  ];
  const preset = scenarios.find(s => s.request.amount === request.amount && s.request.receipt === request.receipt && s.request.exception === request.exception);
  const policyFields = [
    { key: "receiptFrom", label: "Receipt required from" },
    { key: "financeFrom", label: "Finance review from" },
  ] as const;

  function reset() {
    setRequest(initialExpense);
    setPolicy(defaultPolicy);
    setView("Workflow");
    select(null);
    setTestResults(null);
    setReplay(n => n + 1);
  }

  return <section id="systems-lab" aria-labelledby="lab-title" className="section-grid scroll-mt-20 border-y py-16 sm:py-24">
    <div className="container mx-auto px-4">
      <p className="section-kicker text-skillTeal">Independent portfolio project</p>
      <h2 id="lab-title" className="section-heading mt-3 text-3xl font-bold tracking-tight sm:text-5xl">Interactive <span className="text-skillTeal">Business Systems Lab</span></h2>
      <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">Route a fictional expense claim. Change its evidence or approval limits, then trace the decision from business requirement to execution.</p>
      <div className="lab-shell mt-8">
        <header className="lab-bar"><div><GitBranch size={20} /><h3>Expense approval</h3></div><button onClick={reset}><RotateCcw size={15} />Reset lab</button></header>
        <div className="lab-body">
          <aside className="lab-inputs" aria-label="Expense request">
            <label htmlFor="lab-preset">Scenario preset</label>
            <select id="lab-preset" value={preset?.name || ""} onChange={e => {
              const scenario = scenarios.find(s => s.name === e.target.value);
              if (scenario) { setRequest(scenario.request); select(null); }
            }}>
              {!preset && <option value="">Custom request</option>}
              {scenarios.map(s => <option key={s.name}>{s.name}</option>)}
            </select>
            <MoneyInput id="lab-amount" label="Claim amount" value={request.amount} error={result.errors.amount} change={amount => setRequest({ ...request, amount })} />
            <label className="lab-check"><input type="checkbox" checked={request.receipt} onChange={e => setRequest({ ...request, receipt: e.target.checked })} />Receipt attached</label>
            <label className="lab-check"><input type="checkbox" checked={request.exception} onChange={e => setRequest({ ...request, exception: e.target.checked })} />Policy exception</label>
            <div className="lab-verdict" role="status"><small>Routing decision</small><strong>{outcomes[result.outcome]}</strong></div>
            <button className="lab-replay" onClick={() => { setView("Workflow"); select(null); setReplay(n => n + 1); }}><Play size={14} />Replay execution</button>
          </aside>
          <Tabs className="lab-inspector" value={view} onValueChange={setView}>
            <TabsList aria-label="Technical inspection" className="lab-tabs">{views.map(v => <TabsTrigger key={v} value={v}>{v}</TabsTrigger>)}</TabsList>
            <TabsContent value="Workflow" className="lab-pane">
              <div className="lab-pane-title"><h4>Execution path</h4><span>{result.trace.length} / {rules.length} rules evaluated</span></div>
              <div className="lab-flow" aria-label="Rule sequence and possible exits">
                {rules.map((rule, index) => {
                  const step = result.trace.find(s => s.rule === rule.id);
                  const state = step ? step.triggered ? "triggered" : "continued" : "skipped";
                  return <div key={rule.id} className="lab-step" data-state={state} style={{ "--delay": index * 110 + "ms" } as CSSProperties}>
                    <button type="button" aria-pressed={rule.id === inspected.id} onClick={() => select(rule.id)}>
                      <small>R0{index + 1}</small><b>{rule.label}</b><span>{state}</span>
                    </button>
                    <i key={executionKey} className="lab-wire" aria-hidden="true" />
                    <div className="lab-exit"><ArrowDown size={14} aria-hidden="true" />{outcomes[rule.outcome]}</div>
                  </div>;
                })}
              </div>
              <div className="lab-detail"><CornerDownRight size={17} /><div><strong>{inspected.label}</strong><p>{inspected.criterion}</p><p>{evaluation?.reason || "An earlier rule ended this execution."}</p></div></div>
              <details className="lab-log" open><summary><Terminal size={15} /> Execution log</summary>
                <ol>{result.trace.map(step => <li key={step.rule}><code>{step.triggered ? "TRIGGER" : "CONTINUE"}</code><span>{step.reason}</span></li>)}</ol>
              </details>
            </TabsContent>
            <TabsContent value="Business rules" className="lab-pane">
              <div className="lab-pane-title"><h4>Approval policy</h4><span>First match ends the run</span></div>
              <div className="lab-limits">{policyFields.map(({ key, label }) => <MoneyInput key={key} id={"lab-" + key} label={label} value={policy[key]} error={result.errors[key]} change={value => setPolicy({ ...policy, [key]: value })} />)}</div>
              <ol className="lab-rule-list">{rules.map(rule => <li key={rule.id}><b>{rule.label}</b><p>{rule.criterion}</p></li>)}</ol>
            </TabsContent>
            <TabsContent value="JSON" className="lab-pane">
              <div className="lab-json">{payloads.map(({ label, value }) => <div key={label}><h4>{label}</h4><pre tabIndex={0}>{JSON.stringify(value, null, 2)}</pre></div>)}</div>
            </TabsContent>
            <TabsContent value="Acceptance criteria" className="lab-pane">
              <div className="lab-pane-title"><h4>Acceptance criteria</h4></div>
              <ol className="lab-rule-list">{rules.map((rule, i) => <li key={rule.id}><code>AC-0{i + 1}</code><p>{rule.criterion}</p><strong>Expected route · {outcomes[rule.outcome]}</strong></li>)}</ol>
            </TabsContent>
            <TabsContent value="Test cases" className="lab-pane">
              <div className="lab-pane-title"><h4>Executable test cases</h4><button className="lab-replay" onClick={() => setTestResults(cases.map(runCase))}><Play size={14} />Run tests</button></div>
              <p className="text-sm text-muted-foreground">Each case runs the engine with its own reference inputs and policy. Expand a case to inspect its payload.</p>
              <p className="my-3 font-mono text-sm" role="status">{testResults ? testResults.filter(t => t.passed).length + " / " + cases.length + " passed" : cases.length + " cases ready"}</p>
              {cases.map((example, i) => <details key={example.name} className="lab-test"><summary>{testResults?.[i].passed && <Check size={14} />} {example.name}</summary>
                <p>Expected · {outcomes[example.expected]}</p>
                <pre>{JSON.stringify({ request: { ...initialExpense, ...example.request }, policy: { ...defaultPolicy, ...example.policy }, actual: testResults?.[i].response.outcome || "Awaiting run" }, null, 2)}</pre>
              </details>)}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  </section>;
}
