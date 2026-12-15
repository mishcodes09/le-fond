"use client";
import { useRef, useState } from "react";
import { contact } from "@/lib/contact";

const initial = { service: "", goal: "", budget: "", timeline: "", role: "", name: "", company: "", email: "", phone: "", location: "", website: "" };
const labels = { service: "Project type", goal: "Project goals", budget: "Budget", timeline: "Timeline", role: "Decision-making role", name: "Name", company: "Business", email: "Email", phone: "Phone", location: "Location", website: "Website" };
const steps = ["Your project", "Budget & timing", "Your details"];

export function EnquiryForm() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(initial);
  const [review, setReview] = useState(false);
  const heading = useRef(null);
  function update(event) {
    const { name, value } = event.target;
    event.target.setCustomValidity("");
    setValues(previous => ({ ...previous, [name]: value }));
  }
  function move(next) {
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  }
  function submit(event) {
    event.preventDefault();
    for (const field of event.currentTarget.elements) {
      if (field.required && typeof field.value === "string" && !field.value.trim()) {
        field.setCustomValidity("Please enter a value.");
        field.reportValidity();
        return;
      }
    }
    if (step < 2) move(step + 1);
    else {
      setReview(true);
      requestAnimationFrame(() => heading.current?.focus());
    }
  }
  const message = "Hi Le Fond, I’d like a quote for my project.\n\n" + Object.entries(values).filter(([, value]) => value.trim()).map(([key, value]) => `${labels[key]}: ${value.trim()}`).join("\n\n");
  const draftUrl = `${contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
  return (
    <div className="quote-form-shell">
      <ol className="quote-progress" aria-label="Quote request steps">
        {steps.map((title, index) => <li key={title} className={index <= step ? "is-active" : ""} aria-current={!review && step === index ? "step" : undefined}><span>{index + 1}</span>{title}</li>)}
      </ol>
      {review ? (
        <div className="quote-review">
          <h3 tabIndex={-1} ref={heading}>Review your quote request.</h3>
          <p>Check your details, then send your request to our team on WhatsApp.</p>
          <dl>{Object.entries(values).filter(([, value]) => value.trim()).map(([key, value]) => <div key={key}><dt>{labels[key]}</dt><dd>{value}</dd></div>)}</dl>
          <div className="quote-form-actions"><button className="button secondary" type="button" onClick={() => { setReview(false); move(0); }}>Edit request</button><a className="button quote-send" href={draftUrl} target="_blank" rel="noopener noreferrer">Send Quote Request via WhatsApp</a></div>
          <p className="quote-note">WhatsApp opens a draft for you to review and send. We’ll review your project before preparing a tailored quote. No booking or payment is made here.</p>
        </div>
      ) : (
        <form className="quote-form" onSubmit={submit}>
          <h3 tabIndex={-1} ref={heading}>{steps[step]}</h3>
          {step === 0 && <>
            <label>What do you need help with?<select name="service" value={values.service} onChange={update} required><option value="" disabled>Select a project type</option><option>New website</option><option>Website redesign</option><option>Landing page</option><option>Conversion optimisation</option><option>Customer journey & business systems</option><option>Website audit</option><option>I’d like guidance</option></select></label>
            <label>What would you like to achieve?<textarea name="goal" value={values.goal} onChange={update} required minLength={20} maxLength={2000} rows={5} placeholder="Tell us about your business, the challenge and what a successful project would look like." /></label>
            <p className="quote-note">A few specific details help us recommend the right scope.</p>
          </>}
          {step === 1 && <>
            <label>What budget have you set aside?<select name="budget" value={values.budget} onChange={update} required><option value="" disabled>Select a budget range</option><option>Under R10,000</option><option>R10,000–R25,000</option><option>R25,000–R50,000</option><option>R50,000–R100,000</option><option>R100,000+</option><option>I need guidance on budget</option></select></label>
            <label>When would you like to get started?<select name="timeline" value={values.timeline} onChange={update} required><option value="" disabled>Select a timeline</option><option>Within a month</option><option>In 1–3 months</option><option>In 3–6 months</option><option>My timeline is flexible</option></select></label>
            <label>What is your role in the project?<select name="role" value={values.role} onChange={update} required><option value="" disabled>Select your role</option><option>Owner or final decision-maker</option><option>Project lead making a recommendation</option><option>Part of the decision-making team</option><option>Researching options for someone else</option></select></label>
          </>}
          {step === 2 && <>
            <div className="quote-field-pair"><label>Your name<input name="name" value={values.name} onChange={update} required maxLength={100} autoComplete="name" /></label><label>Business name<input name="company" value={values.company} onChange={update} required maxLength={150} autoComplete="organization" /></label></div>
            <div className="quote-field-pair"><label>Email address<input type="email" name="email" value={values.email} onChange={update} required maxLength={150} autoComplete="email" /></label><label>Contact number<input type="tel" name="phone" value={values.phone} onChange={update} required minLength={7} maxLength={30} autoComplete="tel" /></label></div>
            <label>Where is your business based?<input name="location" value={values.location} onChange={update} required maxLength={150} placeholder="City and country" autoComplete="address-level2" /></label>
            <label>Current website <span>(optional)</span><input type="url" name="website" value={values.website} onChange={update} maxLength={300} placeholder="https://yourbusiness.com" autoComplete="url" /></label>
          </>}
          <div className="quote-form-actions">{step > 0 && <button type="button" className="button secondary" onClick={() => move(step - 1)}>Back</button>}<button className="button quote-next" type="submit">{step === 2 ? "Review Quote Request" : "Continue"}</button></div>
          <p className="quote-note">Your details stay in this form until you choose to open WhatsApp. This website does not store your request.</p>
        </form>
      )}
    </div>
  );
}
