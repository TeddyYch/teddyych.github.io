import { useState, type PointerEvent } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import "./workbench.css";

const objects = [
  { id: "ledger", label: "Accounting notes", detail: "At Ask IT, I translated accounting logic into Python.", href: "#experience", link: "Explore my experience" },
  { id: "map", label: "Systems sketch", detail: "I use stakeholder interviews to map requirements and define what needs validating.", href: "#recruit-case-study", link: "Read the discovery case" },
  { id: "prototype", label: "Interface prototype", detail: "I built MINGTO HK to make BaZi and Zi Wei readings easier to explore in Cantonese.", href: "#product", link: "Explore MINGTO HK" },
] as const;

type ObjectId = typeof objects[number]["id"];

function Drawing({ id }: { id: ObjectId }) {
  if (id === "ledger") return <svg viewBox="0 0 140 94" aria-hidden="true">
    <text x="8" y="17">Journal</text>
    <path d="M8 27h124M8 47h124M8 65h124M8 82h124M64 27v55M97 27v55" />
    <g className="desk-ink"><path d="M13 39h28m28 0h20m-76 19h38m51 0h23m-110 16h19m34 0h23" /></g>
  </svg>;
  if (id === "map") return <svg className="decision-map" viewBox="0 0 210 124" aria-hidden="true">
    <text x="6" y="16">Proposed requirement</text>
    <g fill="none"><path d="M16 55h24m68 0h20V40h14"/><circle cx="12" cy="55" r="4"/>
      <rect className="decision-gate" x="40" y="43" width="68" height="24" rx="2"/>
      <path className="clarify-route" d="M108 55h20v22h14"/></g>
    <g className="decision-label"><text x="49" y="59">Agreed?</text><text x="144" y="44">Baseline</text><text className="clarify-label" x="144" y="81">Clarify</text></g>
    <text x="6" y="114">What still needs validating?</text>
  </svg>;
  return <svg viewBox="0 0 145 94" aria-hidden="true">
    <text x="8" y="17">Interface study</text><g fill="none"><rect x="8" y="26" width="129" height="60" rx="2"/><path d="M8 36h129m-69 9H18m0 8h39m-39 8h32"/><circle className="desk-ink" cx="103" cy="61" r="14"/><ellipse cx="103" cy="61" rx="20" ry="8" transform="rotate(-30 103 61)"/></g>
  </svg>;
}

export default function HeroSystemVisual() {
  const [active, setActive] = useState<ObjectId>("map");
  const reduced = useReducedMotion();
  const current = objects.find(item => item.id === active)!;

  function tilt(event: PointerEvent<HTMLButtonElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const button = event.currentTarget;
    const bounds = button.getBoundingClientRect();
    button.style.setProperty("--yaw", `${((event.clientX - bounds.left) / bounds.width - .5) * 15}deg`);
    button.style.setProperty("--pitch", `${(.5 - (event.clientY - bounds.top) / bounds.height) * 12}deg`);
  }

  return <aside className="desk" aria-labelledby="desk-heading">
    <h2 id="desk-heading">On my desk</h2>
    <div className="desk-stage hero-parallax-visual" role="group" aria-label="Explore objects on my desk">
      {objects.map(item => <button key={item.id} type="button" className={`desk-object desk-${item.id}`}
        aria-pressed={active === item.id} aria-controls="desk-detail"
        onPointerEnter={event => { if (event.pointerType === "mouse") setActive(item.id); }}
        onFocus={() => setActive(item.id)} onClick={() => setActive(item.id)} onPointerMove={tilt}
        onPointerLeave={({ currentTarget }) => { currentTarget.style.removeProperty("--yaw"); currentTarget.style.removeProperty("--pitch"); }}>
        <span className="desk-sheet"><Drawing id={item.id}/></span>
        <span className="desk-label">{item.label}</span>
      </button>)}
    </div>
    <div className="desk-detail" id="desk-detail" aria-live="polite">
      <p>{current.detail}</p>
      <a href={current.href}>{current.link} <span aria-hidden="true">↗</span></a>
    </div>
  </aside>;
}
