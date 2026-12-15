"use client";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
const examples = [
  ["solar", "Solar", "Find the right solar solution.", "Explore Solar Solutions"],
  ["dental", "Healthcare", "Find the right care for you.", "Book an Appointment"],
  ["commerce", "Home services", "Get the right help for your project.", "Request a Quote"],
];
function MiniSite({ example }) {
  const [type, , title, cta] = example;
  return <div className={`mini-site mini-${type}`}><div className="mini-nav"><b>LE FOND</b><span>Design concept</span></div><div className="mini-page"><h3>{title}</h3><div className="mini-art" aria-hidden="true">{Array.from({length:6}, (_, i) => <i key={i} />)}</div><span className="mini-cta">{cta} <Icon name="arrowUpRight" /></span><div className="mini-columns"><span>Clear information</span><span>Meaningful calls to action</span><span>Seamless enquiry experiences</span></div></div></div>;
}
export function Showcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(!!prefersReduced), [prefersReduced]);
  useEffect(() => {
    if (reduced || paused) return;
    const timer = setInterval(() => { if (!document.hidden) setActive(n => (n + 1) % examples.length); }, 5000);
    return () => clearInterval(timer);
  }, [reduced, paused]);
  return <div className="journey-showcase"><h2>Make every interaction count.</h2>
    <div className="sf-collage" aria-label="Illustrative website and customer journey designs"><div className="collage-sheet sheet-one"><MiniSite example={examples[active]} /></div><div className="collage-sheet sheet-two"><MiniSite example={examples[(active + 1) % examples.length]} /></div><div className="collage-pipeline"><strong>Every visitor has a journey. Make it count.</strong>{[["Website visitor", "Discovered"], ["Service viewed", "Interested"], ["Enquiry submitted", "Captured"], ["Lead assessed", "Qualified"], ["Proposal sent", "In progress"]].map(([name,status]) => <div key={name}><i />{name}<b>{status}</b></div>)}</div><span className="collage-caption">Illustrative design concepts</span></div>
    <div role="group" aria-label="Showcase industry" className="segmented">{examples.map(([, name], i) => <button key={name} aria-pressed={active === i} onClick={() => { setActive(i); setPaused(true); }}>{name}</button>)}</div>
    {!reduced && <button className="demo-toggle" onClick={() => setPaused(!paused)}>{paused ? "Resume showcase" : "Pause showcase"}</button>}
  </div>;
}
