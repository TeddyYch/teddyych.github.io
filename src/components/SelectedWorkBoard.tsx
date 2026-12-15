import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import "./selected-work-board.css";

const projects = [
  { number: "01", name: "Recruit HK", contributions: ["Map requirements", "Compare vendors", "Prioritise MVP scope"], href: "#recruit-case-study" },
  { number: "02", name: "MINGTO HK", contributions: ["Build a Cantonese web app", "Design the zodiac experience", "Ship the daily guide"], href: "#product" },
  { number: "03", name: "Stock Thesis Monitor", contributions: ["Validate market signals", "Weigh research sources", "Compare thesis scenarios"], href: "#stock-monitor" },
] as const;

function openCase(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const hash = event.currentTarget.hash;
  const section = document.getElementById(hash.slice(1));
  const intro = hash === "#recruit-case-study" && window.matchMedia("(min-width: 900px)").matches
    ? document.getElementById("experience-intro")
    : section?.querySelector<HTMLElement>("[data-project-intro]");
  if (!intro) return;

  event.preventDefault();
  if (location.hash !== hash) history.pushState(history.state, "", hash);
  intro.querySelector<HTMLElement>("h2, h4")?.focus({ preventScroll: true });
  // The page's scroll-padding leaves space for the sticky navigation. Align the
  // intro itself, not the padded outer section or its independent scroll margin.
  intro.scrollIntoView({ behavior: "instant", block: "start" });
}

export default function SelectedWorkBoard() {
  const boardRef = useRef<HTMLElement>(null);
  const hasFlipped = useRef(false);
  const [cycle, setCycle] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const board = boardRef.current;
    if (!board || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
    }, { threshold: .1 });
    observer.observe(board);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused || reducedMotion) return;
    let timer: number;
    function schedule(delay: number) {
      timer = window.setTimeout(() => {
        if (!document.hidden) {
          hasFlipped.current = true;
          setCycle(value => value + 1);
        }
        schedule(3600);
      }, delay);
    }
    schedule(hasFlipped.current ? 3600 : 1600);
    return () => window.clearTimeout(timer);
  }, [inView, paused, reducedMotion]);

  return (
    <nav className="selected-work section-grid" aria-labelledby="selected-work-title" ref={boardRef}
      data-in-view={inView ? "" : undefined} data-cycle={cycle}>
      <div className="selected-work__layout container relative mx-auto px-4">
        <header className="selected-work__header">
          <div>
            <p className="selected-work__eyebrow">Portfolio index</p>
            <h2 id="selected-work-title">Selected work</h2>
          </div>
          <div className="selected-work__controls">
            <p className="selected-work__hint">Choose a project to read the case.</p>
            {!reducedMotion && <button className="selected-work__pause" type="button" onClick={() => setPaused(value => !value)}>
              {paused ? "Resume board" : "Pause board"}
            </button>}
          </div>
        </header>
        <div className="selected-work__panel">
          <div className="selected-work__columns" aria-hidden="true">
            <span>No.</span><span>Project</span><span>Contribution</span>
          </div>
          <ol className="selected-work__list" role="list">
            {projects.map(({ number, name, contributions, href }) => {
              const current = contributions[(reducedMotion ? 0 : cycle) % contributions.length];
              const previous = contributions[(cycle + contributions.length - 1) % contributions.length];
              return (
              <li key={href}>
                <a className="selected-work__row" href={href} onClick={openCase}>
                  <span className="selected-work__number" aria-hidden="true">{number}</span>
                  <span className="selected-work__name">{name}</span>
                  <span className="sr-only">{contributions.join(", ")}</span>
                  <span className="selected-work__plate" aria-hidden="true">
                    <span className="selected-work__current">{current}</span>
                    {cycle > 0 && !reducedMotion && <span key={cycle}>
                      <span className="selected-work__flap selected-work__flap--old-bottom"><span>{previous}</span></span>
                      <span className="selected-work__flap selected-work__flap--top"><span>{previous}</span></span>
                      <span className="selected-work__flap selected-work__flap--bottom"><span>{current}</span></span>
                    </span>}
                  </span>
                  <ArrowUpRight className="selected-work__arrow" size={19} aria-hidden="true" />
                </a>
              </li>
              );
            })}
          </ol>
        </div>
      </div>
    </nav>
  );
}
