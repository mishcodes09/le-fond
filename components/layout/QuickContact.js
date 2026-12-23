"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { contact, isTradesPath } from "@/lib/contact";

export function QuickContact() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const panel = useRef(null);
  const trigger = useRef(null);
  const path = usePathname();
  const trades = isTradesPath(path);
  const mainUrl = trades ? contact.auditUrl : contact.clinicCheckUrl;
  useEffect(() => {
    const update = () => {
      const viewingQuote = ["quote", "audit", "clinic-check"].some(id => {
        const bounds = document.getElementById(id)?.getBoundingClientRect();
        return bounds && bounds.top < window.innerHeight && bounds.bottom > 0;
      });
      setVisible(window.scrollY > 240 && !viewingQuote);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [path]);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);
  function show() {
    panel.current.showModal();
    setOpen(true);
  }
  function close() {
    panel.current.close();
  }
  return (
    <>
      <nav
        className={`quick-dock${visible ? " is-visible" : ""}`}
        aria-label="Le Fond quick navigation"
        inert={!visible ? "" : undefined}
        aria-hidden={!visible}
      >
        <Link href={mainUrl}>
          <Icon name="grid" />
          <span>{trades ? "Free Website Audit" : "Free clinic checklist"}</span>
        </Link>
        <Link href="/" aria-label="Le Fond home" className="quick-brand">
          <span>LE FOND</span>
        </Link>
        <button
          type="button"
          ref={trigger}
          onClick={show}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="quick-contact"
        >
          <Icon name="message" />
          <span>Contact</span>
        </button>
      </nav>
      <dialog
        id="quick-contact"
        ref={panel}
        className="quick-panel"
        aria-labelledby="quick-contact-title"
        onClose={() => {
          setOpen(false);
          trigger.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="quick-panel-inner">
          <header>

            <button
              type="button"
              aria-label="Close contact options"
              onClick={close}
              autoFocus
            >
              <Icon name="close" />
            </button>
            <h2 id="quick-contact-title">Let’s talk about your website.</h2>
            <p>Choose how you’d like to talk to Le Fond.</p>
          </header>
          <div className="quick-options">
            <Link href={mainUrl} onClick={close}><Icon name="grid" /><span><strong>{trades ? "Get a Free Website Audit" : "Get the free clinic checklist"}</strong><small>{trades ? "Find what could work better on your site" : "Ten questions, about 15 minutes"}</small></span><Icon name="arrowUpRight" /></Link>
            <a className="quick-book" href={contact.bookingUrl}>
              <Icon name="calendar" />
              <span>
                <strong>Book a Discovery Call</strong>
                <small>15 minutes to discuss your business</small>
              </span>
              <Icon name="arrowUpRight" />
            </a>
            <a href={contact.whatsappUrl}>
              <Icon name="message" />
              <span>
                <strong>WhatsApp</strong>
                <small>Send us a message</small>
              </span>
              <Icon name="arrowUpRight" />
            </a>
            <a href={`mailto:${contact.email}`}>
              <Icon name="mail" />
              <span>
                <strong>Send an email</strong>
                <small>{contact.email}</small>
              </span>
              <Icon name="arrowUpRight" />
            </a>
          </div>
          <p className="quick-panel-note">
            A clearer website. An easier way to get in touch.
          </p>
        </div>
      </dialog>
    </>
  );
}
