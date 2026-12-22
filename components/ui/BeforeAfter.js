"use client";
import { useState } from "react";
import Image from "next/image";

export function BeforeAfter({ before, after, name }) {
  const [position, setPosition] = useState(50);
  function point(event) {
    const box = event.currentTarget.getBoundingClientRect();
    setPosition(Math.round(Math.max(0, Math.min(100, (event.clientX - box.left) / box.width * 100))));
  }
  function keyboard(event) {
    const changes = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -10, PageUp: 10 };
    if (event.key === "Home" || event.key === "End" || event.key in changes) {
      event.preventDefault();
      setPosition(value => event.key === "Home" ? 0 : event.key === "End" ? 100 : Math.max(0, Math.min(100, value + changes[event.key])));
    }
  }
  return <figure className="before-after">
    <div className="comparison-frame" style={{ "--reveal": `${position}%` }}
      onPointerDown={event => { if (event.button !== 0) return; event.currentTarget.setPointerCapture(event.pointerId); point(event); }}
      onPointerMove={event => { if (event.currentTarget.hasPointerCapture(event.pointerId)) point(event); }}>
      <div className="comparison-after"><Image src={after} alt={`${name}: independent redesign concept`} fill sizes="(max-width: 700px) 90vw, 760px" draggable={false} /><span className="comparison-label comparison-label-after" aria-hidden="true">After</span></div>
      <div className="comparison-before"><Image src={before} alt={`${name}: original website from the archived project screenshot`} fill sizes="(max-width: 700px) 90vw, 760px" draggable={false} /><span className="comparison-label comparison-label-before" aria-hidden="true">Before</span></div>
      <span className="comparison-divider" aria-hidden="true" />
      <span className="comparison-handle" role="slider" tabIndex={0} aria-label={`Compare the original and redesign concept for ${name}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={position} aria-valuetext={`${position}% original website revealed`} onKeyDown={keyboard}>
        <svg width="20" height="16" viewBox="0 0 28 20" fill="none" aria-hidden="true"><path d="m9 5-5 5 5 5M19 5l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
    </div>
    <figcaption><span>Compare the original and redesign concept</span><div className="comparison-views" role="group" aria-label={`Choose a full website view for ${name}`}><button type="button" aria-pressed={position > 50} onClick={() => setPosition(100)}>Before</button><button type="button" aria-pressed={position <= 50} onClick={() => setPosition(0)}>After</button></div></figcaption>
  </figure>;
}
