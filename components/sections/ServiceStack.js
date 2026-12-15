"use client";
import { useEffect, useRef } from "react";
import { ContactButton } from "@/components/ui/ContactButton";

export function ServiceStack({ services }) {
  const stack = useRef(null);
  useEffect(() => {
    const cards = Array.from(stack.current.children);
    const observer = new ResizeObserver(entries => {
      for (const { target } of entries) {
        target.style.setProperty("--card-height", `${target.getBoundingClientRect().height}px`);
      }
    });
    cards.forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="sf-benefits service-stack" ref={stack}>
      {services.map(({ name, title, description, items }, index) => (
        <article key={name} style={{ "--stack-top": `${24 + index * 24}px`, "--stack-order": index + 1 }}>
          <span className="sf-card-number">{name}.</span>
          <h3>{title}</h3>
          <p>{description}</p>
          <div className="benefit-form"><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></div>
          <ContactButton channel="quote" />
        </article>
      ))}
    </div>
  );
}
