"use client";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ContactButton } from "@/components/ui/ContactButton";
import { isClinicPath } from "@/lib/contact";
const links = [
  ["Services", "/#services"],
  ["Projects", "/work"],
  ["How We Work", "/#how-it-works"],
  ["Get a Quote", "/#quote"],
  ["About", "/about"],
];
export function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const mainAction = isClinicPath(path) ? { channel: "clinicCheck", label: "Free clinic checklist" } : { channel: "audit", label: "Free website audit" };
  const trigger = useRef(null);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    function close(e) {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="site-header">
      <div className="wrap nav-row">
        <div className="nav-island">
        <Link href="/" aria-label="Le Fond home" className="brand-lockup">

          <Image src="/images/logo.png" alt="Le Fond Studio" className="brand-logo" width={190} height={190} priority />
        </Link>
        </div>
        <nav className="nav-links" aria-label="Main navigation">
          {links.map(([name, href]) => (
            <Link
              href={href}
              key={name}
              aria-current={path === href ? "page" : undefined}
            >
              {name}
            </Link>
          ))}
        </nav>
        <div className="nav-tools">

          <div className="nav-cta">
            <ContactButton {...mainAction} />
          </div>
          <button
            ref={trigger}
            className="menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={open ? "mobile-menu" : undefined}
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open && (
        <nav
          className="mobile-menu"
          id="mobile-menu"
          aria-label="Mobile navigation"
        >
          {links.map(([name, href]) => (
            <Link href={href} key={name} onClick={() => setOpen(false)}>
              {name}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)}>
            Contact
          </Link>
          <div className="actions">
            <ContactButton {...mainAction} />
            <ContactButton channel="quote" />
          </div>
        </nav>
      )}
    </header>
  );
}
