const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const load = name => import("data:text/javascript;base64," + fs.readFileSync(path.join(__dirname, "../lib", name)).toString("base64"));
const person = { name: " Test Practice ", email: " test@example.com " };

test("clinic check requests keep only the name and email", async () => {
  const { validateEnquiry } = await load("enquiries.js");
  assert.deepEqual(validateEnquiry({ kind: "clinic-check", ...person, newsletter: true, phone: "123", goal: "x" }), { kind: "clinic-check", name: "Test Practice", email: "test@example.com" });
  assert.throws(() => validateEnquiry({ kind: "clinic-check", ...person, name: " " }));
  assert.throws(() => validateEnquiry({ kind: "clinic-check", ...person, email: "not-an-email" }));
  assert.throws(() => validateEnquiry({ kind: "unknown", ...person }));
});

test("a newsletter entry exists only after an explicit tick", async () => {
  const { newsletterSignup, newsletterConsent } = await load("enquiries.js");
  for (const newsletter of [undefined, null, false, "", "false", "true", "on", 1]) assert.equal(newsletterSignup({ ...person, newsletter }), null);
  assert.deepEqual(newsletterSignup({ ...person, newsletter: true }), { kind: "newsletter", name: "Test Practice", email: "test@example.com", consent: newsletterConsent });
});
