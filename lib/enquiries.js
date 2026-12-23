export const projectTypes = ["New website", "Website revamp", "Landing page", "Make my website easier to use", "I need advice"];
export const budgets = ["Under R10,000", "R10,000–R25,000", "R25,000–R50,000", "R50,000–R100,000", "R100,000+", "I need help with my budget"];
export const currencies = [{ code: "ZAR", label: "ZAR — South African rand" }, { code: "USD", label: "USD — US dollar" }, { code: "GBP", label: "GBP — British pound" }, { code: "EUR", label: "EUR — Euro" }];
export const budgetOptions = {
  ZAR: budgets,
  USD: ["Under $1,000", "$1,000–$2,500", "$2,500–$5,000", "$5,000–$10,000", "$10,000+", "I need help with my budget"],
  GBP: ["Under £800", "£800–£2,000", "£2,000–£4,000", "£4,000–£8,000", "£8,000+", "I need help with my budget"],
  EUR: ["Under €900", "€900–€2,300", "€2,300–€4,500", "€4,500–€9,000", "€9,000+", "I need help with my budget"],
};
export const timelines = ["Within a month", "In 1–3 months", "In 3–6 months", "I’m flexible"];

export const newsletterConsent = "Send me occasional website tips for clinics.";

export function validateEnquiry(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("Please check your request.");
  if (!["quote", "audit", "clinic-check"].includes(input.kind)) throw new Error("Please choose a quote, audit or clinic check request.");
  const limits = { website: 300, goal: 2000, email: 150, name: 100, service: 100, currency: 3, budget: 100, timeline: 100, phone: 30 };
  const fields = { audit: ["website", "goal", "email"], "clinic-check": ["name", "email"] }[input.kind] || Object.keys(limits);
  const data = { kind: input.kind };
  for (const field of fields) {
    const value = input[field] ?? "";
    if (typeof value !== "string" || value.length > limits[field]) throw new Error("Please check the length of your answers.");
    data[field] = value.trim();
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || /[\r\n]/.test(data.email)) throw new Error("Please enter a valid email address.");
  if (data.kind === "quote" && data.goal.length < 10) throw new Error("Please tell us a little more about what you need.");
  if (data.kind === "audit" && !data.website) throw new Error("Please enter your website address.");
  if (data.website) {
    let url;
    try { url = new URL(data.website); } catch { throw new Error("Please enter a full website address, starting with https://."); }
    if (!["http:", "https:"].includes(url.protocol) || !url.hostname || url.username || url.password) throw new Error("Please enter a valid website address.");
  }
  if (data.kind !== "audit" && !data.name) throw new Error("Please enter your name.");
  if (data.kind === "quote") {
    if (!currencies.some(currency => currency.code === data.currency) || !projectTypes.includes(data.service) || !budgetOptions[data.currency]?.includes(data.budget) || !timelines.includes(data.timeline)) throw new Error("Please choose your project type, currency, budget and timing.");
    if (data.phone && (data.phone.length < 7 || !/^[+\d\s().-]+$/.test(data.phone))) throw new Error("Please check your phone number or leave it empty.");
  }
  return data;
}

// Newsletter consent is its own record. Only an explicit tick creates one.
export function newsletterSignup({ name, email, newsletter }) {
  if (newsletter !== true) return null;
  return { kind: "newsletter", name: name.trim(), email: email.trim(), consent: newsletterConsent };
}
