const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const load = name => import("data:text/javascript;base64," + fs.readFileSync(path.join(__dirname, "../lib", name)).toString("base64"));

test("location defaults cover the specified countries", async () => {
  const { currencyForCountry } = await load("currency.js");
  for (const country of ["ZA", "NA", "BW", "LS", "SZ"]) assert.equal(currencyForCountry(country), "ZAR");
  for (const country of ["AT", "BE", "CY", "DE", "EE", "ES", "FI", "FR", "GR", "HR", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK"]) assert.equal(currencyForCountry(country), "EUR");
  assert.equal(currencyForCountry("GB"), "GBP");
  for (const country of ["US", "KW", "CA", "AU", "CH"]) assert.equal(currencyForCountry(country), "USD");
  for (const country of [undefined, null, "", " "]) assert.equal(currencyForCountry(country), "ZAR");
  assert.equal(currencyForCountry(" gb "), "GBP");
});

test("currency preferences use a 30-day site-wide cookie and safe fallback", async () => {
  const { readCurrencyCookie, currencyCookie } = await load("currency.js");
  assert.equal(readCurrencyCookie("other=x; lf_currency=GBP; next=y"), "GBP");
  assert.equal(readCurrencyCookie("lf_currency=EUR"), "EUR");
  for (const value of ["", "lf_currency=BAD", "lf_currency=GBP%3Btest"]) assert.equal(readCurrencyCookie(value), "ZAR");
  assert.equal(currencyCookie("USD"), "lf_currency=USD; Path=/; Max-Age=2592000; SameSite=Lax");
  assert.ok(currencyCookie("EUR", true).endsWith("; Secure"));
  assert.throws(() => currencyCookie("BAD"));
});

test("each budget list matches the requested currency and remains in submission data", async () => {
  const { budgetOptions, projectTypes, timelines, validateEnquiry } = await load("enquiries.js");
  const help = "I need help with my budget";
  const expected = {
    ZAR: ["Under R10,000", "R10,000–R25,000", "R25,000–R50,000", "R50,000–R100,000", "R100,000+", help],
    USD: ["Under $1,000", "$1,000–$2,500", "$2,500–$5,000", "$5,000–$10,000", "$10,000+", help],
    GBP: ["Under £800", "£800–£2,000", "£2,000–£4,000", "£4,000–£8,000", "£8,000+", help],
    EUR: ["Under €900", "€900–€2,300", "€2,300–€4,500", "€4,500–€9,000", "€9,000+", help],
  };
  const input = { kind: "quote", name: "Test Visitor", email: "visitor@example.com", goal: "Make our website easier to use.", service: projectTypes[0], timeline: timelines[0] };
  for (const [currency, ranges] of Object.entries(expected)) {
    assert.deepEqual(budgetOptions[currency], ranges);
    for (const budget of ranges) {
      const payload = JSON.parse(JSON.stringify(validateEnquiry({ ...input, currency, budget })));
      assert.equal(payload.currency, currency); assert.equal(payload.budget, budget);
    }
  }
  assert.throws(() => validateEnquiry({ ...input, currency: "GBP", budget: expected.ZAR[0] }));
  const audit = validateEnquiry({ kind: "audit", website: "https://example.com", email: "visitor@example.com", goal: "" });
  assert.equal(audit.currency, undefined);
});
