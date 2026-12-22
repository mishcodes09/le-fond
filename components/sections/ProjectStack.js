"use client";
import { useEffect, useRef } from "react";

export function ProjectStack({ children }) {
  const stack = useRef(null);
  useEffect(() => {
    const observer = new ResizeObserver(entries => {
      for (const { target } of entries) {
        target.style.setProperty("--project-card-height", `${Math.ceil(target.getBoundingClientRect().height)}px`);
      }
    });
    Array.from(stack.current.children).forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, []);
  return <div className="project-grid project-stack" ref={stack}>{children}</div>;
}
