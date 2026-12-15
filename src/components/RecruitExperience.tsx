import recruitLogo from "@/assets/logos/recruit.jpg";

const milestones = [
  "Vendor evaluation and selection",
  "Project kick-off",
  "Cross-functional stakeholder interviews",
  "Initial business and technical documentation",
  "Product ideation and branding alignment workshop",
  "Initial KPI definition and submission",
];

const positions = [
  {
    role: "Business System Analyst",
    dates: "December 2026 – Present",
    responsibilities: [
      "Analyse business and technical requirements for enterprise digital transformation and legacy system modernisation.",
      "Coordinate cloud infrastructure work and technical dependencies.",
      "Align stakeholders on product discovery and MVP priorities.",
      "Define business success KPIs and validate analytics.",
      "Coordinate project governance, vendor dependencies, scope and milestones.",
    ],
  },
  {
    role: "Business Analyst",
    dates: "September 2026 – November 2026",
    responsibilities: [
      "Analysed business requirements and gaps during project initiation and discovery.",
      "Evaluated vendors and commercial proposals, analysed budgets and supported statement-of-work negotiations.",
      "Coordinated cross-functional stakeholders.",
    ],
  },
];

export default function RecruitExperience() {
  return (
    <li id="recruit-hk" className="timeline-entry timeline-entry--left timeline-entry--teal scroll-mt-24">
      <div className="timeline-identity">
        <span className="timeline-year">2026</span>
        <span className="timeline-marker" aria-hidden="true"><img src={recruitLogo} alt="" /></span>
      </div>
      <article className="timeline-card timeline-card--prominent" aria-labelledby="recruit-heading">
        <div className="timeline-card__heading">
          <div>
            <h3 id="recruit-heading">Recruit HK</h3>
            <p className="timeline-card__date">Recruit.com.hk</p>
          </div>
          <span className="status-chip status-chip--blue">Current</span>
        </div>
        <p className="mt-4 text-sm leading-6">Promoted to Business System Analyst after my first three months.</p>
        {positions.map(position => (
          <section key={position.role} className="mt-5 border-t pt-4">
            <h4 className="font-display font-semibold">{position.role}</h4>
            <p className="timeline-card__date">{position.dates}</p>
            <ul className="timeline-card__highlights">
              {position.responsibilities.map(text => <li key={text}><span aria-hidden="true" />{text}</li>)}
            </ul>
          </section>
        ))}
      </article>
      <section id="recruit-case-study" tabIndex={-1} aria-labelledby="recruit-case-title" className="recruit-case scroll-mt-24 rounded-xl border bg-card p-5 sm:p-6">
        <div data-project-intro>
          <p className="section-kicker text-skillTeal">Recruit HK · Case study</p>
          <h4 id="recruit-case-title" tabIndex={-1} className="mt-3 font-display text-2xl font-semibold leading-tight">Enterprise Digital Transformation &amp; System Modernisation</h4>
          <p className="mt-3 text-sm font-semibold text-skillTeal">Discovery &amp; Alignment — Ongoing</p>
        </div>
        <h5 className="mt-6 border-t pt-5 font-display text-sm font-semibold">Discovery milestones</h5>
        <ul className="timeline-card__highlights">
          {milestones.map(milestone => <li key={milestone}><span aria-hidden="true" />{milestone}</li>)}
        </ul>
        <div className="mt-5 border-l-2 border-skillTeal pl-4 text-sm leading-6">
          <strong>Under validation</strong>
          <p className="text-muted-foreground">KPI measurement definitions and the requirements baseline.</p>
        </div>
      </section>
    </li>
  );
}
