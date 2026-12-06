"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CALENDLY_URL } from "@/lib/constants";

const industries = ["Roofing", "Flooring", "Plumbing", "HVAC", "Electrical", "Construction", "Remodeling", "Landscaping", "Painting", "Fencing", "Cleaning", "Other"];

export function WebsiteDemoForm() {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState("No, I need a new website.");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"].forEach((key) => {
      const value = params.get(key);
      if (value) sessionStorage.setItem(key, value.slice(0, 500));
    });
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 1) { setStep(2); return; }
    const fields = new FormData(event.currentTarget);
    const params = new URLSearchParams(window.location.search);
    const attribution: Record<string, string> = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"].forEach((key) => {
      const value = params.get(key) || sessionStorage.getItem(key);
      if (value) attribution[key] = value.slice(0, 500);
    });
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/website-demo", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ industry: fields.get("industry"), websiteStatus: status, website: fields.get("website") || "", name: fields.get("name"), business: fields.get("business"), email: fields.get("email"), phone: fields.get("phone"), location: fields.get("location"), message: fields.get("message") || "", consent: fields.get("consent") === "on", companyUrl: fields.get("companyUrl") || "", attribution }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error || "Unable to send your request.");
      router.push("/thank-you/websites");
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to send your request."); }
    finally { setLoading(false); }
  }

  return <form onSubmit={submit} className="demo-form">
    <p className="demo-form-step">Step {step} of 2</p>
    <div hidden={step !== 1}>
      <label>What type of business do you own?<select name="industry" required defaultValue=""><option value="" disabled>Select your industry</option>{industries.map((item) => <option key={item}>{item}</option>)}</select></label>
      <label>Do you currently have a website?<select name="websiteStatus" value={status} onChange={(e) => setStatus(e.target.value)}><option>No, I need a new website.</option><option>Yes, but it needs improvement.</option><option>Yes, but I want a complete redesign.</option></select></label>
      {status !== "No, I need a new website." && <label>Current website URL <span>(optional)</span><input name="website" type="url" placeholder="https://example.com" /></label>}
    </div>
    <div hidden={step !== 2}>
      <label>Full name<input name="name" required={step === 2} minLength={2} autoComplete="name" /></label>
      <label>Business name<input name="business" required={step === 2} minLength={2} autoComplete="organization" /></label>
      <label>Business email<input name="email" required={step === 2} type="email" autoComplete="email" /></label>
      <label>Phone number<input name="phone" required={step === 2} type="tel" minLength={7} autoComplete="tel" /></label>
      <label>City and state<input name="location" required={step === 2} minLength={2} /></label>
      <label>Additional information <span>(optional)</span><textarea name="message" maxLength={2000} rows={3} /></label>
      <label className="demo-consent"><input type="checkbox" name="consent" required={step === 2} /> I agree to be contacted about my website request using the details provided.</label>
      <div className="demo-trap" aria-hidden="true"><label>Leave blank<input name="companyUrl" tabIndex={-1} autoComplete="off" /></label></div>
    </div>
    {error && <p role="alert" className="demo-error">{error} <a href={CALENDLY_URL}>Book a call</a>.</p>}
    <button className="demo-button w-full" type="submit" disabled={loading}>{loading ? "Sending…" : step === 1 ? "Continue" : "Get My Free Website Demo"}</button>
    {step === 2 && <button className="demo-back" type="button" onClick={() => setStep(1)}>Back</button>}
    <p className="demo-form-note">We use your details to respond to your request.</p>
  </form>;
}
