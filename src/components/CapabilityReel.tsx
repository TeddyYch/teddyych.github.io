const items = [
  { label: "Map requirements", tone: "blue" },
  { label: "Evaluate vendors", tone: "teal" },
  { label: "Prioritise MVP scope", tone: "purple" },
  { label: "Model accounting rules", tone: "green" },
  { label: "Define success metrics", tone: "teal" },
  { label: "Build interfaces", tone: "blue" },
  { label: "Coordinate delivery", tone: "purple" },
  { label: "Automate workflows", tone: "green" },
  { label: "Investigate alerts", tone: "orange" },
  { label: "Validate research signals", tone: "teal" },
] as const;

function ReelGroup() {
  return (
    <div className="capability-reel__group">
      {items.map((item) => (
        <span key={item.label} className={`capability-reel__item capability-reel__item--${item.tone}`}>
          <span aria-hidden="true" />{item.label}
        </span>
      ))}
    </div>
  );
}

export default function CapabilityReel() {
  return (
    <section className="capability-reel" aria-label="Capability summary" tabIndex={0}>
      <ul className="sr-only">
        {items.map((item) => <li key={item.label}>{item.label}</li>)}
      </ul>
      <div className="capability-reel__viewport" aria-hidden="true">
        <div className="capability-reel__track capability-reel__track--front"><ReelGroup /><ReelGroup /></div>
      </div>
    </section>
  );
}
