// Isolated browser storage and URL fixtures. No live requests.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const { outputText } = ts.transpileModule(fs.readFileSync("lib/lead-source.ts", "utf8"), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
});
const source = {};
const location = { pathname: "/commercial-plumbing-leads", search: "?gclid=private&email=a@example.com" };
const privacy = {};
const page = {referrer: "https://example.com/search?private=123"};
const storage = {getItem(){return this.data}, setItem(key, value){this.data=value}};
new Function("exports","location","document","navigator","sessionStorage",outputText)(
  source,location,page,privacy,storage
);
assert.deepEqual(source.leadSource(), {
  entry_path: location.pathname, form_path: location.pathname,
  referring_host: "example.com", utm_source: "google", utm_medium: "cpc"
});
assert(!storage.data.includes("private"));
location.pathname = "/contact";
location.search = "";
page.referrer = "";
assert.equal(source.leadSource().entry_path, "/commercial-plumbing-leads");
location.search = "?fbclid=private&utm_campaign=water-heaters";
assert.equal(source.leadSource().utm_source, "facebook");
assert.equal(source.leadSource().utm_campaign, "water-heaters");
assert.equal(source.leadSource().utm_medium, undefined);
privacy.globalPrivacyControl = true;
assert.deepEqual(source.leadSource(), {});
privacy.globalPrivacyControl = false;
privacy.doNotTrack = "1";
assert.deepEqual(source.leadSource(), {});
privacy.doNotTrack = "0";
storage.getItem = storage.setItem = () => {throw Error("disabled")};
assert.equal(source.leadSource().entry_path, "/contact");
console.log("Passed attribution, privacy, and blocked storage checks");
