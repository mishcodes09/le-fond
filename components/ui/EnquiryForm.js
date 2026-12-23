"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { contact, web3forms } from "@/lib/contact";
import { projectTypes, currencies, budgetOptions, timelines, validateEnquiry, newsletterSignup, newsletterConsent } from "@/lib/enquiries";

import { readCurrencyCookie, currencyCookie } from "@/lib/currency";

const initial = { service: "", website: "", goal: "", currency: "ZAR", budget: "", timeline: "", name: "", email: "", phone: "", newsletter: false, company_url: "" };
const checklistUrl = "/downloads/clinic-website-check.pdf";
const labels = { service: "Project type", website: "Website", goal: "What needs changing", currency: "Budget currency", budget: "Budget", timeline: "Timing", name: "Name", email: "Email", phone: "Phone" };

async function submitToWeb3Forms(accessKey, data, subject) {
  if (!accessKey) throw new Error("Online requests aren’t available yet. Please email us.");
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...data, access_key: accessKey, botcheck: false, subject, from_name: "Le Fond Studio", replyto: data.email }),
    signal: AbortSignal.timeout(20000),
  });
  const result = await response.json();
  if (!response.ok || result.success !== true) {
    throw new Error(response.status === 429
      ? "We’re receiving too many requests right now. Please try again later or email us."
      : "We couldn’t send your request. Please try again or email us.");
  }
}

export function EnquiryForm({ kind = "quote" }) {
  const audit = kind === "audit";
  const clinicCheck = kind === "clinic-check";
  const quote = !audit && !clinicCheck;
  const [currencyKnown, setCurrencyKnown] = useState(!quote);
  const [newsletterStatus, setNewsletterStatus] = useState("idle");
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(initial);
  const [review, setReview] = useState(false);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const heading = useRef(null);
  const submitting = useRef(false);
  useEffect(() => {
    if (quote) {
      let currency = "ZAR";
      try { currency = readCurrencyCookie(document.cookie); } catch { /* Cookies may be disabled. */ }
      setValues(previous => ({ ...previous, currency, budget: "" }));
    }
    setCurrencyKnown(true);
  }, [quote]);
  function focusHeading() { requestAnimationFrame(() => heading.current?.focus()); }
  function update(event) {
    event.target.setCustomValidity("");
    setValues(previous => ({ ...previous, [event.target.name]: event.target.type === "checkbox" ? event.target.checked : event.target.value, ...(event.target.name === "currency" ? { budget: "" } : {}) }));
    if (event.target.name === "currency") {
      try { document.cookie = currencyCookie(event.target.value, window.location.protocol === "https:"); } catch { /* The selected value still applies if cookies are disabled. */ }
    }
    setError("");
  }
  function move(next) { setStep(next); setError(""); focusHeading(); }
  function continueForm(event) {
    event.preventDefault();
    for (const field of event.currentTarget.elements) {
      if (field.required && typeof field.value === "string" && !field.value.trim()) {
        field.setCustomValidity("Please fill in this field.");
        field.reportValidity();
        return;
      }
    }
    if (!quote) send();
    else if (step === 0) move(1);
    else { setReview(true); focusHeading(); }
  }
  async function send() {
    if (submitting.current) return;
    submitting.current = true;
    setStatus("sending");
    setError("");
    try {
      const data = validateEnquiry({ kind, ...values });
      if (values.company_url) throw new Error("We couldn’t send this request. Please email us instead.");
      const accessKey = audit
        ? web3forms.auditAccessKey || web3forms.accessKey
        : web3forms.accessKey;
      await submitToWeb3Forms(accessKey, data, clinicCheck ? "Le Fond: clinic website check request" : audit ? "Le Fond: free website audit request" : "Le Fond: quote request");
      const signup = clinicCheck ? newsletterSignup(values) : null;
      if (signup) {
        // Sent separately so a newsletter problem never blocks the checklist.
        setNewsletterStatus("sending");
        submitToWeb3Forms(web3forms.newsletterAccessKey || web3forms.accessKey, signup, "Le Fond: newsletter opt-in")
          .then(() => setNewsletterStatus("success"), () => setNewsletterStatus("error"));
      }
      setStatus("success"); setValues(previous => ({ ...initial, currency: previous.currency })); focusHeading();
    } catch (failure) {
      setStatus("error");
      setError(failure.name === "TimeoutError" || failure.name === "AbortError"
        ? "We couldn’t confirm your request. Please try again or email us."
        : failure.message === "Failed to fetch" ? "Please check your connection and try again." : failure.message);
    } finally { submitting.current = false; }
  }
  const sending = status === "sending";
  const failure = error && <p className="form-error" role="alert">{error} You can also <a href={`mailto:${contact.email}`}>email Le Fond</a>. Your answers are still here.</p>;
  const note = clinicCheck ? <p className="quote-note">We use your details to give you the checklist and reply if you contact us. We keep them for up to six months after our last contact. You only get website tips if you tick the box. <Link href="/privacy">Privacy information</Link>.</p> : <p className="quote-note">We’ll reply by email within 24 hours. We keep enquiries for six months after our last contact. <Link href="/privacy">Privacy information</Link>.</p>;
  return <div className="quote-form-shell" aria-busy={sending || !currencyKnown}>
    {status === "success" && clinicCheck ? <div className="quote-review" role="status">
      <h3 tabIndex={-1} ref={heading}>Thank you. Your checklist is ready.</h3>
      <p>Open your website on your phone and work through the ten questions.</p>
      <div className="quote-form-actions"><a className="button quote-send" href={checklistUrl} download>Download the checklist (PDF)</a></div>
      {newsletterStatus === "success" && <p className="quote-note">We’ve also received your request for website tips. You can unsubscribe at any time.</p>}
      {newsletterStatus === "error" && <p className="quote-note">We couldn’t record your request for website tips. Please <a href={`mailto:${contact.email}`}>email Le Fond</a> if you’d still like them.</p>}
    </div> : status === "success" ? <div className="quote-review" role="status">
      <h3 tabIndex={-1} ref={heading}>Thanks—we’ve received your {audit ? "audit" : "quote"} request.</h3>
      <p>{audit ? "We’ll email you within 24 hours about your free website audit." : "We’ll review your project and email you within 24 hours."}</p>
      <p className="quote-note">{audit ? "The audit is free. Any website changes are quoted separately." : "Your price will be confirmed in a written quote."}</p>
    </div> : <>
      {quote && <ol className="quote-progress" aria-label="Quote request steps">
        {["Your project", "Your details"].map((title, index) => <li key={title} className={index <= step ? "is-active" : ""} aria-current={!review && step === index ? "step" : undefined}><span>{index + 1}</span>{title}</li>)}
      </ol>}
      {review ? <div className="quote-review">
        <h3 tabIndex={-1} ref={heading}>Check your request.</h3><p>Send it here. We’ll reply by email.</p>
        <dl>{Object.entries(values).filter(([key, value]) => labels[key] && value.trim()).map(([key, value]) => <div key={key}><dt>{labels[key]}</dt><dd>{value}</dd></div>)}</dl>
        {failure}
        <div className="quote-form-actions"><button className="button secondary" type="button" disabled={sending} onClick={() => { setReview(false); move(0); }}>Edit Request</button><button className="button quote-send" type="button" disabled={sending} onClick={send}>{sending ? "Sending…" : "Request My Quote"}</button></div>
        {note}
      </div> : <form className="quote-form" onSubmit={continueForm}>
        <h3 tabIndex={-1} ref={heading}>{clinicCheck ? "Get the free checklist." : audit ? "Get your free website audit." : step === 0 ? "Your project" : "Where should we reply?"}</h3>
        {audit && <p>Share your website and what’s bothering you. We’ll review it and email you our feedback.</p>}
        <fieldset disabled={sending} className="enquiry-fields">
          <legend className="sr-only">{clinicCheck ? "Clinic website check request" : audit ? "Website audit request" : step === 0 ? "Project details" : "Contact details"}</legend>
          {(audit || (quote && step === 0)) && <>
            {!audit && <label>What do you need?<select name="service" value={values.service} onChange={update} required><option value="" disabled>Choose a project type</option>{projectTypes.map(item => <option key={item}>{item}</option>)}</select></label>}
            <label>Your website {!audit && <span>(optional)</span>}<input name="website" type="url" value={values.website} onChange={update} required={audit} maxLength={300} placeholder="https://yourbusiness.co.za" autoComplete="url" /></label>
            <label>{audit ? <>What’s your main concern? <span>(optional)</span></> : "What would you like to change?"}<textarea name="goal" value={values.goal} onChange={update} required={!audit} minLength={audit ? undefined : 10} maxLength={2000} rows={3} placeholder={audit ? "For example: people struggle to find our services." : "Tell us what you need from your website."} /></label>
            {!audit && <>{currencyKnown ? <div className="quote-field-pair"><label>Budget currency<select name="currency" value={values.currency} onChange={update} required>{currencies.map(currency => <option value={currency.code} key={currency.code}>{currency.label}</option>)}</select></label><label>Your budget<select name="budget" value={values.budget} onChange={update} required><option value="" disabled>Choose a budget range</option>{budgetOptions[values.currency].map(item => <option key={item}>{item}</option>)}</select></label></div> : <p className="quote-note" role="status">Loading budget options…</p>}<label>When would you like to start?<select name="timeline" value={values.timeline} onChange={update} required><option value="" disabled>Choose a start date</option>{timelines.map(item => <option key={item}>{item}</option>)}</select></label></>}
          </>}
          {(!quote || step === 1) && <>
            {!audit && <label>Your name<input name="name" value={values.name} onChange={update} required maxLength={100} autoComplete="name" /></label>}
            <label>Email address<input name="email" type="email" value={values.email} onChange={update} required maxLength={150} autoComplete="email" /></label>
            {clinicCheck && <label className="enquiry-check"><input name="newsletter" type="checkbox" checked={values.newsletter} onChange={update} /><span>{newsletterConsent} (optional)</span></label>}
            {quote && <label>Phone number <span>(optional)</span><input name="phone" type="tel" value={values.phone} onChange={update} minLength={7} maxLength={30} autoComplete="tel" /></label>}
          </>}
          <div className="enquiry-trap" aria-hidden="true"><label>Leave this empty<input name="company_url" value={values.company_url} onChange={update} tabIndex={-1} autoComplete="off" /></label></div>
        </fieldset>
        {failure}
        <div className="quote-form-actions">{!audit && step > 0 && <button type="button" className="button secondary" onClick={() => move(0)}>Edit Project</button>}<button className="button quote-next" type="submit" disabled={sending || !currencyKnown}>{sending ? "Sending…" : clinicCheck ? "Get My Free Checklist" : audit ? "Request My Free Audit" : step === 0 ? "Add Contact Details" : "Review My Request"}</button></div>
        {note}
      </form>}
    </>}
  </div>;
}
