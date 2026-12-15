import { useEffect, useRef, type MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import "./selected-work-board.css";

const projects = [
  { number: "01", name: "Recruit HK", contribution: "Map requirements and scope", href: "#recruit-case-study" },
  { number: "02", name: "MINGTO HK", contribution: "Build a Cantonese web product", href: "#product" },
  { number: "03", name: "Stock Thesis Monitor", contribution: "Validate market signals", href: "#stock-monitor" },
] as const;

function openCase(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const hash = event.currentTarget.hash;
  const section = document.getElementById(hash.slice(1));
  if (!section) return;
  event.preventDefault();
  if (location.hash !== hash) history.pushState(history.state, "", hash);
  section.focus({ preventScroll: true });
  section.scrollIntoView({ behavior: "instant", block: "start" });
}

export default function SelectedWorkBoard() {
  const boardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const board = boardRef.current;
    if (!board || !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      board.dataset.entered = "";
      observer.disconnect();
    }, { threshold: .25 });
    observer.observe(board);
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="selected-work section-grid" aria-labelledby="selected-work-title" ref={boardRef}>
      <div className="container relative mx-auto px-4">
        <header className="selected-work__header">
          <div>
            <p className="selected-work__eyebrow">Portfolio index</p>
            <h2 id="selected-work-title">Selected work</h2>
          </div>
          <p className="selected-work__hint">Choose a project to read the case.</p>
        </header>
        <div className="selected-work__panel">
          <div className="selected-work__columns" aria-hidden="true">
            <span>No.</span><span>Project</span><span>Contribution</span>
          </div>
          <ol className="selected-work__list" role="list">
            {projects.map(({ number, name, contribution, href }) => (
              <li key={href}>
                <a className="selected-work__row" href={href} onClick={openCase}>
                  <span className="selected-work__number" aria-hidden="true">{number}</span>
                  <span className="selected-work__plate">
                    <span>{name}</span>
                    <span className="selected-work__flap" aria-hidden="true"><span>{name}</span></span>
                  </span>
                  <span className="selected-work__contribution">{contribution}</span>
                  <ArrowUpRight className="selected-work__arrow" size={19} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </nav>
  );
}
