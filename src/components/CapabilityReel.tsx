const ribbons = [
  {
    labels: ["Map requirements", "Evaluate vendors", "Prioritise MVP scope", "Model accounting rules", "Define success metrics"],
    style: "capability-reel__ribbon--primary",
  },
  {
    labels: ["Build interfaces", "Coordinate delivery", "Automate workflows", "Investigate alerts", "Validate research signals"],
    style: "capability-reel__ribbon--secondary",
  },
] as const;

function ReelGroup({ labels }: { labels: readonly string[] }) {
  return (
    <div className="capability-reel__group">
      {[...labels, ...labels, ...labels].map((text, index) => (
        <span className="capability-reel__phrase" key={index}>{text}</span>
      ))}
    </div>
  );
}

export default function CapabilityReel() {
  return (
    <section className="capability-reel" aria-label="Professional focus">
      <ul className="sr-only">
        {ribbons.flatMap(({ labels }) => [...labels]).map(text => <li key={text}>{text}</li>)}
      </ul>
      {ribbons.map(({ labels, style }) => (
        <div className={`capability-reel__ribbon ${style}`} key={style} aria-hidden="true">
          <div className="capability-reel__static">
            {labels.map(text => <span key={text}>{text}</span>)}
          </div>
          <div className="capability-reel__track">
            <ReelGroup labels={labels} />
            <ReelGroup labels={labels} />
          </div>
        </div>
      ))}
    </section>
  );
}
