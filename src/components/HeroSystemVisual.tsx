import { useEffect, useId, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { ArrowUpLeft, ArrowRight, RotateCcw } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import "./workbench.css";

const steps = [
  { kicker: "The request", copy: "Can we let the team update their own records?", action: "Lift the request" },
  { kicker: "The decision", copy: "Let the team edit a draft, without changing what’s live.", action: "Lift the decision" },
  { kicker: "The test", copy: "Save a change as a draft. Check what people can see before and after approval.", action: "Start the case again" },
] as const;

export default function HeroSystemVisual() {
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();
  const curlId = useId();
  const drag = useRef<{ id: number; x: number; y: number; progress: number } | null>(null);
  const suppressClick = useRef(false);
  const artifacts = useRef<HTMLDivElement>(null);
  const motionFrame = useRef<number | null>(null);
  const progress = useRef(0);
  const page = steps[step];

  useEffect(() => () => {
    if (motionFrame.current !== null) cancelAnimationFrame(motionFrame.current);
  }, []);

  function setLift(value: number) {
    progress.current = value;
    artifacts.current?.style.setProperty("--lift-progress", value.toFixed(3));
  }

  function finishLift(open: boolean) {
    const element = artifacts.current;
    if (!element || motionFrame.current !== null) return;
    if (reduced) {
      if (open) setStep(1);
      return;
    }
    const start = progress.current;
    const end = open ? 1 : 0;
    const duration = open ? 680 - 300 * start : 235;
    const startedAt = performance.now();
    element.dataset.lifting = open ? "forward" : "return";
    setLift(start);

    const tick = (now: number) => {
      const time = Math.min(1, (now - startedAt) / duration);
      const eased = time < .5 ? 2 * time * time : 1 - (-2 * time + 2) ** 2 / 2;
      setLift(start + (end - start) * eased);
      if (time < 1) {
        motionFrame.current = requestAnimationFrame(tick);
        return;
      }
      motionFrame.current = null;
      if (open) setStep(1);
      else {
        delete element.dataset.lifting;
        element.style.removeProperty("--lift-progress");
      }
    };

    motionFrame.current = requestAnimationFrame(tick);
  }

  useEffect(() => {
    if (step === 0) return;
    progress.current = 0;
    const element = artifacts.current;
    if (element) {
      element.style.removeProperty("--lift-progress");
      delete element.dataset.lifting;
    }
  }, [step]);

  function advance() {
    if (motionFrame.current !== null || artifacts.current?.dataset.lifting) return;
    if (step === 0) finishLift(true);
    else setStep((step + 1) % steps.length);
  }

  function liftStart(event: PointerEvent<HTMLButtonElement>) {
    suppressClick.current = false;
    if (reduced || motionFrame.current !== null || event.pointerType !== "mouse" ||
        event.button !== 0 || step !== 0) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, progress: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.dataset.dragging = "true";
  }

  function liftMove(event: PointerEvent<HTMLButtonElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    const travel = start.y - event.clientY + (start.x - event.clientX) * 0.36;
    start.progress = Math.min(.76, Math.max(0, travel / 119));
    if (Math.hypot(start.x - event.clientX, start.y - event.clientY) > 8) suppressClick.current = true;
    setLift(start.progress);
  }

  function liftEnd(event: PointerEvent<HTMLButtonElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    drag.current = null;
    delete event.currentTarget.dataset.dragging;
    if (start.progress >= .52) {
      suppressClick.current = true;
      finishLift(true);
    } else if (suppressClick.current) finishLift(false);
    else {
      progress.current = 0;
      artifacts.current?.style.removeProperty("--lift-progress");
    }
  }

  function cancelLift(event: PointerEvent<HTMLButtonElement>) {
    if (!drag.current || drag.current.id !== event.pointerId) return;
    drag.current = null;
    suppressClick.current = false;
    delete event.currentTarget.dataset.dragging;
    finishLift(false);
  }

  function clickPaper(event: MouseEvent<HTMLButtonElement>) {
    if (event.detail !== 0 && suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    advance();
  }

  return (
    <aside className="decision-desk" aria-labelledby="decision-desk-title">
      <header className="decision-desk__header">
        <div>
          <h2 id="decision-desk-title">From a messy request<br className="decision-desk__break" /> to a testable decision</h2>
        </div>
        <p className="decision-desk__index" aria-label={`Page ${step + 1} of 3`}>0{step + 1} <span>/ 03</span></p>
      </header>

      <div ref={artifacts} className="decision-desk__artifacts hero-parallax-visual" data-page={step}>
        <article className="decision-desk__note" aria-label={step === 2 ? "Acceptance check" : "Decision note"}>
          <div className="decision-desk__underlay" aria-hidden={step === 0}>
            <p className="decision-desk__small">What to protect</p>
            <p className="decision-desk__underlay-copy">A draft should never overwrite the live record.</p>
            <p className="decision-desk__annotation">01 <span>·</span> Keep the live version intact</p>
          </div>
          <div className="decision-desk__note-main" aria-live="polite" aria-atomic="true">
            <p className="decision-desk__small">{step === 2 ? "Acceptance check" : "Decision note"}</p>
            <h3>{step === 2 ? "Check what goes live." : "Separate editing from approval."}</h3>
            {step === 2 ? (
              <dl className="decision-desk__split">
                <div><dt>Given</dt><dd>An editor saves a draft.</dd></div>
                <div><dt>Expected</dt><dd>The old version stays live until a reviewer approves.</dd></div>
              </dl>
            ) : (
              <dl className="decision-desk__split">
                <div><dt>Team</dt><dd>Edit and save a draft.</dd></div>
                <div><dt>Reviewer</dt><dd>Approve before it goes live.</dd></div>
              </dl>
            )}
          </div>
          <button className="decision-desk__ticket" type="button" onClick={advance}>
            {step === 0 ? "Reveal decision" : step === 1 ? "Test the approval" : "Start again"}
            {step === 2 ? <RotateCcw size={13} aria-hidden="true" /> : <ArrowRight size={13} aria-hidden="true" />}
          </button>
        </article>

        <button
          type="button"
          className={`decision-desk__paper decision-desk__paper--${step}`}
          aria-label={page.action}
          aria-describedby="decision-desk-paper-copy"
          onPointerDown={liftStart}
          onPointerMove={liftMove}
          onPointerUp={liftEnd}
          onPointerCancel={cancelLift}
          onLostPointerCapture={cancelLift}
          onClick={clickPaper}
        >
          <span className="decision-desk__sheet" aria-hidden="true" />
          <svg className="decision-desk__curl" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <linearGradient id={curlId} x1="0" y1="1" x2=".8" y2=".23" gradientUnits="objectBoundingBox">
                <stop stopColor="#91754d" />
                <stop offset=".45" stopColor="#e1c99e" />
                <stop offset=".72" stopColor="#f9eed6" />
                <stop offset="1" stopColor="#c5a678" />
              </linearGradient>
            </defs>
            <path d="M100 0C97 35 57 88 0 100C21 83 29 56 36 38C64 34 88 21 100 0Z" fill={`url(#${curlId})`} />
            <path d="M100 0C97 35 57 88 0 100" fill="none" stroke="#fff6e3" strokeOpacity=".75" strokeWidth="1.2" />
          </svg>
          <span className="decision-desk__small">{step === 0 ? page.kicker : step === 1 ? "Next: run the test" : "↺  Back to the request"}</span>
          <span id="decision-desk-paper-copy" className={step === 0 ? "decision-desk__handwriting" : "sr-only"}>{page.copy}</span>
          <span className="decision-desk__lift" aria-hidden="true">
            {step === 2 ? "Start again" : "Lift to reveal"}
          </span>
        </button>
        {step === 0 && <span className="decision-desk__corner-hint" aria-hidden="true"><ArrowUpLeft size={19} /> Lift to reveal</span>}
      </div>

      <div className="decision-desk__footer">
        <p>An illustrative example of turning an ambiguous request into a test the team can run.</p>
        <a className="decision-desk__case" href="#selected-work">Explore my projects <span aria-hidden="true">↗</span></a>
      </div>
    </aside>
  );
}
