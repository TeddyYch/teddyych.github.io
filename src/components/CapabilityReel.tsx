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

const rows = [items.slice(0, 5), items.slice(5)];

export default function CapabilityReel() {
  return (
    <section className="capability-reel" aria-label="Capability summary">
      {rows.map((row, index) => (
        <div key={index} className={`capability-reel__ribbon ${index === 0 ? "capability-reel__ribbon--primary" : "capability-reel__ribbon--secondary"}`}>
          <span className="capability-reel__index" aria-hidden="true">{index === 0 ? "01" : "02"}</span>
          <ul className="capability-reel__track" role="list">
            {row.map(({ label, tone }) => (
              <li key={label} className="capability-reel__item" data-tone={tone}>
                <span aria-hidden="true" />{label}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
