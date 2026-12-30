const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const base = "http://127.0.0.1:3198";
if (process.env.GROW_LEAD_WEBHOOK_URL)
  throw new Error("Run against a local preview without a receiver");
(async () => {
  const b = await chromium.launch({ channel: "msedge", headless: true });
  try {
    const p = await b.newPage({ reducedMotion: "reduce" });
    p.setDefaultTimeout(7000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error" && !m.text().includes("503")) errors.push(m.text().slice(0, 100));
    });
    let tags = 0;
    let mock = false,
      sent = 0;
    await p.route("**/*", async (r) => {
      const u = new URL(r.request().url());
      if (u.hostname === "www.clarity.ms" && u.pathname.startsWith("/tag/")) {
        tags++;
        return r.fulfill({ contentType: "application/javascript", body: "" });
      }
      if (u.pathname === "/api/grow") {
        const body = r.request().postDataJSON();
        assert.equal(body.attribution.utm_source, "instagram");
        assert.equal(body.currency, "GBP");
        assert.equal(body.contact.marketingConsent, false);
        return r.continue();
      }
      if (u.hostname === "api.web3forms.com") {
        const headers = {
          "Access-Control-Allow-Origin": base,
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
        };
        if (r.request().method() === "OPTIONS") return r.fulfill({ status: 204, headers });
        const fields = r.request().postDataJSON();
        assert(fields.access_key);
        assert.equal(fields.email, "test@example.com");
        if (fields.form_type) {
          assert.equal(fields.entry_path, "/facebook-ads-agency-for-plumbers");
          assert.equal(fields.utm_source, "facebook");
          assert.equal(fields.utm_campaign, "install");
          assert.equal(fields.form_path, fields.form_type === "Hero Lead Capture" ? "/" : "/contact");
          return r.fulfill({ headers, json: { success: true } });
        }
        assert.equal(fields.entry_path, "/grow");
        assert.equal(fields.utm_source, "instagram");
        assert.equal(fields.marketingConsent, "No");
        assert.equal(fields.marketingReadinessScore, "26/100");
        sent++;
        return r.fulfill({ headers, json: { success: mock } });
      }
      if (u.origin === base) return r.continue();
      if (r.request().resourceType() === "script")
        return r.fulfill({ contentType: "application/javascript", body: "" });
      return r.fulfill({ status: 200, contentType: "text/html", body: "<p>Mock calendar</p>" });
    });
    await p.addInitScript(() => {
      window.events = [];
      window.addEventListener("grow:analytics", (e) => window.events.push(e.detail.event));
    });
    const size = (width) => p.setViewportSize({ width, height: width > 800 ? 860 : 812 });
    const check = async (label) => {
      const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert(over <= 0, label + " overflow " + over);
    };
    const snap = async (name) =>
      process.env.GROW_SCREENSHOTS === "1" &&
      p.screenshot({ path: "docs/grow-" + name + ".png", fullPage: true });
    const click = async (t) => p.getByRole("button", { name: t }).first().click();
    const recorded = () =>
      p.evaluate(() => Array.from(window.clarity?.q ?? [], (args) => Array.from(args)));
    for (const flag of ["doNotTrack", "globalPrivacyControl"]) {
      const privatePage = await b.newPage();
      await privatePage.addInitScript(
        (key) =>
          Object.defineProperty(navigator, key, {
            get: () => (key === "doNotTrack" ? "1" : true),
          }),
        flag
      );
      await privatePage.route("**/*", (route) =>
        new URL(route.request().url()).origin === base
          ? route.continue()
          : route.fulfill({ body: "" })
      );
      await privatePage.goto(base + "/grow", { waitUntil: "networkidle" });
      assert.equal(await privatePage.evaluate(() => typeof window.clarity), "undefined");
      await privatePage.close();
    }
    await p.goto(base + "/grow", { waitUntil: "networkidle" });
    assert.equal(tags, 1);
    assert.deepEqual(await recorded(), [["event", "grow_page_view"]]);
    await p.goto(base + "/grow?utm_source=instagram&utm_medium=bio", { waitUntil: "networkidle" });
    assert.equal(tags, 2);
    assert.equal(await p.title(), "Free Local Business Marketing Assessment | GetLeadLocal");
    assert.equal(
      await p.locator("[rel=canonical]").getAttribute("href"),
      "https://getleadlocal.com/grow"
    );
    for (const width of [320, 360, 375, 390, 414, 480, 768, 1366]) {
      await size(width);
      await check("hero");
      if ([390, 1366].includes(width)) await snap(width === 390 ? "mobile" : "desktop");
    }
    await size(320);
    await click(/Start My Free Check/);
    await click(/^Back/);
    await click(/Start My Free Check/);
    for (const [i, v] of [0, 2, 2, 4, 3, 4, 1].entries()) {
      await check("q" + i);
      if (i === 4) await p.locator("select").selectOption("GBP");
      if (i === 0) {
        await p.locator("[type=radio]").first().focus();
        await p.keyboard.press("Space");
      } else await p.locator(".go-options label").nth(v).click();
      assert(await p.locator("[type=radio]").nth(v).isChecked());
      if (i === 1) {
        await size(390);
        await snap("quiz");
        await size(320);
      }
      await click(/Continue/);
      if (i < 6) {
        await click(/^Back/);
        assert(await p.locator("[type=radio]").nth(v).isChecked());
        await click(/Continue/);
      }
    }
    await p.locator("form").waitFor();
    await check("form");
    assert.equal(await p.locator('form[data-clarity-mask="true"]').count(), 1);
    await click(/Edit answers/);
    await click(/Continue/);
    await p.locator("form").waitFor();
    await click(/Show My Growth Plan/);
    assert.equal(sent, 0);
    for (const [key, val] of Object.entries({
      firstName: "Sam",
      businessName: "Sample Plumbing",
      country: "USA",
      email: "test@example.com",
      phone: "123",
    }))
      await p.locator("[name=" + key + "]").fill(val);
    await click(/Show My Growth Plan/);
    await p.locator("#phone-error").waitFor();
    assert.equal(sent, 0);
    await p.locator("[name=phone]").fill("");
    await click(/Show My Growth Plan/);
    await click(/View my plan anyway/);
    await check("results");
    assert.equal(await p.evaluate(() => window.events.includes("generate_lead")), false);
    await click(/Retry submission/);
    mock = true;
    await click(/Show My Growth Plan/);
    await p.locator(".go-scores").waitFor();
    for (const w of [320, 390, 480, 1366]) {
      await size(w);
      await check("results");
      if (w === 1366) await snap("results");
    }
    assert.equal(sent, 2);
    assert.equal(await p.locator('.go-results[data-clarity-mask="true"]').count(), 1);
    assert.equal(await p.locator("iframe").count(), 0);
    await click(/Book My Free Strategy/);
    assert(
      (await p.locator("iframe").getAttribute("src")).startsWith(
        "https://calendly.com/vinithjain02/getleadlocal?"
      )
    );
    assert.equal(
      await p.locator("dialog a").getAttribute("href"),
      "https://calendly.com/vinithjain02/getleadlocal"
    );
    await click(/Close/);
    const events = await p.evaluate(() => window.events);
    console.log(events);
    assert.equal(events.filter((x) => x === "assessment_step_completed").length, 7);
    assert.equal(events.filter((x) => x === "assessment_completed").length, 1);
    assert(!events.includes("appointment_booked"));
    assert.equal(events.filter((x) => x === "generate_lead").length, 1);
    assert.deepEqual(await recorded(), [
      ["event", "grow_page_view"],
      ["event", "assessment_started"],
      ...Array.from({ length: 7 }, (_, i) => [
        "event",
        "assessment_step_" + (i + 1) + "_completed",
      ]),
      ["event", "assessment_completed"],
      ["event", "lead_form_viewed"],
      ["event", "assessment_results_viewed"],
      ["event", "generate_lead"],
      ["event", "booking_button_clicked"],
    ]);
    for (const path of ["/", "/services", "/contact", "/roofing-website-design"]) {
      const response = await p.goto(base + path);
      assert.equal(response.status(), 200);
      assert.equal(await p.locator("h1").count(), 1);
      assert(await p.locator(".gll-nav").isVisible());
    }
    await p.waitForLoadState("networkidle");
    assert.equal(tags, 6);
    for (const path of ["/blog/angi-vs-thumbtack", "/industries/hvac"]) {
      await p.goto(base + path, { waitUntil: "networkidle" });
      await size(320);
      await p.locator('a[aria-haspopup="dialog"]').first().click();
      const dialog = p.locator("dialog[open]");
      await dialog.frameLocator("iframe").getByText("Mock calendar").waitFor();
      assert.deepEqual(await p.evaluate(() => window.events), ["booking_button_clicked"]);
      const calendar = p.frames().find((frame) =>
        frame.url().startsWith("https://calendly.com/vinithjain02/getleadlocal?")
      );
      assert(calendar);
      // A repeated confirmation for the same booking must only count once.
      await calendar.evaluate((origin) => {
        const confirmation = {
          event: "calendly.event_scheduled",
          payload: { event: { uri: "mock-booking" } },
        };
        parent.postMessage(confirmation, origin);
        parent.postMessage(confirmation, origin);
      }, base);
      await p.waitForFunction(() => window.events.includes("appointment_booked"));
      await dialog.getByText("Close").click();
      assert.deepEqual(await p.evaluate(() => window.events), [
        "booking_button_clicked",
        "appointment_booked",
      ]);
    }
    await p.goto(base + "/facebook-ads-agency-for-plumbers?utm_source=facebook&utm_campaign=install", { waitUntil: "networkidle" });
    await p.locator('main a[href*="calendly.com"]').first().click();
    await p.locator("dialog[open]").frameLocator("iframe").getByText("Mock calendar").waitFor();
    await p.locator("dialog[open]").getByText("Close").click();
    assert.deepEqual(await p.evaluate(() => window.events), ["booking_button_clicked"]);
    for (const path of ["/contact", "/"]) {
      await p.goto(base + path, { waitUntil: "networkidle" });
      const form = p.locator("form").filter({ has: p.locator('[name="email"]') }).first();
      await form.locator('[name="name"]').fill("Test Owner");
      await form.locator('[name="email"]').fill("test@example.com");
      await form.locator('[name="phone"]').fill("2025550100");
      if (path === "/contact") {
        await form.locator('[name="business"]').fill("Test Plumbing");
        await form.locator('[name="message"]').fill("Sample installation enquiry");
      } else {
        await form.locator('[name="service"]').selectOption({ index: 1 });
      }
      await form.locator('[type="submit"]').click();
      await p.waitForFunction(() => window.events.includes("generate_lead"));
      assert.deepEqual(await p.evaluate(() => window.events), ["generate_lead"]);
    }
    console.log("Errors", errors);
    assert.equal(errors.length, 0);
    console.log("Browser checks passed");
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
