// Run with node tests/grow.cjs. No outbound requests or real leads.
const assert = require("node:assert/strict");
const ts = require("typescript");
const fs = require("node:fs");
function load(path) {
  const js = ts.transpileModule(fs.readFileSync(path, "utf8"), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
  }).outputText;
  const exports = {};
  new Function("require", "exports", js)(
    (id) => (id === "@/lib/grow" ? model : id === "./lead-source" ? load("lib/lead-source.ts") : require(id)),
    exports
  );
  return exports;
}
const model = load("lib/grow.ts");
const { POST } = load("app/api/grow/route.ts");
const test = (w, g, r, c = 0, b = 0, i = 0) => model.assess([i, c, w, g, b, r, 0], "USD");
assert.equal(test(0, 0, 0).score, 100);
assert.equal(test(5, 4, 2).score, 72);
assert.equal(test(5, 4, 2).coverage, 25);
assert.equal(test(4, 3, 5).score, 3);
assert.equal(test(3, 1, 3).score, 42);
assert.equal(test(1, 4, 1).score, 72);
for (let w = 0; w < 6; w++)
  for (let m = 0; m < 5; m++)
    for (let r = 0; r < 6; r++) {
      const a = test(w, m, r);
      assert.equal(a.score, test(w, m, r, 0, 5).score);
      assert.equal(a.recommendations.length, 3);
      assert(a.score >= 0 && a.score <= 100);
    }
assert.equal(test(4, 3, 5).service, "Website development");
assert.equal(test(2, 0, 0).service, "Conversion optimisation");
assert.equal(test(0, 2, 0).service, "Local SEO");
assert.equal(test(0, 0, 5).service, "Lead follow-up automation");
assert.equal(test(0, 0, 0, 4, 3).service, "Advertising and tracking audit");
assert.equal(test(0, 0, 0, 0, 4, 5).service, "Meta Ads");
assert.equal(test(0, 0, 0, 0, 4, 0).service, "Google Ads");
const input = {
  submissionId: crypto.randomUUID(),
  contact: {
    firstName: "Test",
    businessName: "Example",
    email: "test@example.com",
    country: "US",
    city: "",
    website: "",
    phone: "",
    marketingConsent: false,
    fax: "",
  },
  currency: "GBP",
  attribution: {
    utm_source: "instagram",
    utm_medium: "reel",
    utm_campaign: "plumbing",
    utm_content: "example",
    entry_path: "/plumbing-marketing-agency",
    form_path: "/grow",
  },
  answers: [0, 2, 2, 0, 3, 2, 1],
};
const request = (data = input, ip = "test") =>
  POST(
    new Request("https://getleadlocal.com/api/grow", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-real-ip": ip,
        origin: "https://getleadlocal.com",
      },
      body: JSON.stringify(data),
    })
  );
const send = async (...args) => (await request(...args)).status;
(async () => {
  delete process.env.GROW_LEAD_WEBHOOK_URL;
  global.fetch = async () => {
    throw Error("Unexpected outbound request");
  };
  const preview = await request();
  assert.equal(preview.status, 200);
  const { saved, delivery, fields } = await preview.json();
  assert.equal(saved, false);
  assert.equal(delivery, "web3forms");
  assert.equal(fields.email, input.contact.email);
  assert.equal(fields.submissionId, input.submissionId);
  assert.equal(fields.utm_source, "instagram");
  assert.equal(fields.marketingConsent, "No");
  assert.equal(fields.recommendations.split("\n").length, 3);
  assert.equal(fields.scoreCoverage, "100%");
  assert(!fields.access_key);
  for (const bad of [
    { email: "x" },
    { fax: "spam" },
    { phone: "123" },
    { website: "javascript:alert(1)" },
    { firstName: " " },
    { country: "" },
  ])
    assert.equal(await send({ ...input, contact: { ...input.contact, ...bad } }), 400);
  assert.equal(await send({ ...input, answers: [1] }), 400);
  assert.equal(await send({ ...input, answers: [99, 1, 1, 1, 1, 1, 1] }), 400);
  process.env.GROW_LEAD_WEBHOOK_URL = "https://example.invalid/grow";
  let calls = 0,
    body;
  global.fetch = async (_, opts) => {
    calls++;
    body = JSON.parse(opts.body);
    await new Promise((r) => setTimeout(r, 30));
    return new Response("", { status: calls === 1 ? 502 : 200 });
  };
  assert.equal(await send(input, "retry"), 502);
  assert.deepEqual(await Promise.all([send(input, "retry"), send(input, "retry")]), [200, 409]);
  assert.equal(await send(input, "retry"), 200);
  assert.equal(calls, 2);
  assert(body.tags.includes("Instagram Lead"));
  assert.equal(body.utm_campaign, "plumbing");
  assert.equal(body.consentTimestamp, null);
  assert.equal(body.scoreCoverage, 100);
  assert(
    !model
      .payload({ ...input, attribution: { utm_source: "google" } })
      .tags.includes("Instagram Lead")
  );
  for (let i = 0; i < 12; i++) await send(input, "limited");
  assert.equal(await send(input, "limited"), 429);
  console.log(
    "Passed scoring, recommendation, input, attribution, retry, rate and duplicate checks"
  );
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
