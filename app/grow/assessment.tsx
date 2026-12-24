"use client";
import { WEB3FORMS_ACCESS_KEY } from "@/lib/web3forms";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  LockKeyhole,
  ShieldCheck,
  Wrench,
  Wind,
  House,
  Zap,
  Grid2X2,
  Trees,
  Sparkles,
  PaintRoller,
  Bug,
  Bath,
  Store,
  Target,
  MousePointerClick,
  NotebookPen,
  MapPin,
  PhoneCall,
  Globe,
  LoaderCircle,
} from "lucide-react";
import { Logo } from "@/components/logo";
import {
  assess,
  areas,
  contactSchema,
  currencies,
  maxima,
  questions,
  utmKeys,
  type Submission,
} from "@/lib/grow";
import { Calendar, Library, track } from "./extras";
import Owner from "./owner";

const icons = [Wrench, Wind, House, Zap, Grid2X2, Trees, Sparkles, PaintRoller, Bug, Bath, Store];
const messages = [
  "Reviewing your answers",
  "Identifying growth opportunities",
  "Preparing your recommendations",
];
const fields = [
  ["firstName", "First name", "text", "given-name"],
  ["businessName", "Business name", "text", "organization"],
  ["email", "Email address", "email", "email"],
  ["country", "Country", "text", "country-name"],
  ["phone", "Phone with country code", "tel", "tel"],
  ["website", "Website URL", "url", "url"],
  ["city", "City", "text", "address-level2"],
] as const;
type Plan = ReturnType<typeof assess>;
const privacy = process.env.NEXT_PUBLIC_GROW_PRIVACY_URL;

function Results({ plan, submission }: { plan: Plan; submission: Submission }) {
  const { answers, contact, currency } = submission;
  return (
    <>
      <p className="go-kicker">Your marketing check</p>
      <h1 tabIndex={-1}>{contact.firstName}, here’s your growth plan.</h1>
      <div className="go-scores go-panel">
        <div>
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="52" fill="none" stroke="#ebe8df" strokeWidth="12" />
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="#143f85"
              pathLength="100"
              strokeDasharray={plan.score + " 100"}
              strokeWidth="12"
              strokeLinecap="round"
              transform="rotate(-90 60 60)"
              className="score-arc"
            />
            <text
              x="60"
              y="66"
              textAnchor="middle"
              fontSize="34"
              fontWeight="900"
              fill="currentColor"
            >
              {plan.score}
            </text>
            <text x="60" y="83" textAnchor="middle" fontSize="11">
              out of 100
            </text>
          </svg>
          <strong>{plan.rating}</strong>
        </div>
        <div>
          <h2>
            {plan.coverage < 100 ? "Partial assessment" : "Marketing readiness"} · {plan.score}/100
          </h2>
          {areas.map((area, i) => {
            const Icon = [Globe, MapPin, PhoneCall][i];
            return (
              <div key={area} className="go-metric">
                <div>
                  <Icon size={17} />
                  {area}
                  <b>{plan.points[i] === null ? "Unassessed" : plan.points[i] + "/" + maxima[i]}</b>
                </div>
                {plan.points[i] !== null && (
                  <progress aria-label={area} max={maxima[i]} value={plan.points[i] ?? 0} />
                )}
              </div>
            );
          })}
          <details>
            <summary>How your score works</summary>
            <p>
              Website enquiries carry 40 points, Maps visibility 35 and response speed 25. We
              exclude unknown answers. You earned {plan.earned} of {plan.coverage} assessed points.
              We divide these numbers, multiply by 100 and round. Spending has no effect.
            </p>
            <p>
              0–39 major opportunities · 40–59 important gaps · 60–79 good foundation · 80–100
              strong foundation.
            </p>
          </details>
        </div>
      </div>
      <p className="go-note">
        Based on your answers only. This self-assessment is neither a verified professional audit
        nor a prediction of financial performance.
      </p>
      <section className="go-actions">
        <p className="go-kicker">Biggest opportunity for {contact.businessName}</p>
        <h2>{plan.opportunity}</h2>
        <p>
          {answers[4] === 0
            ? "Start with changes your team can make without ad spend."
            : "Your monthly budget range is " +
              currency +
              " · " +
              questions[4][1][answers[4]] +
              ". Tackle the first step before committing more money."}
        </p>
        <div>
          {plan.recommendations.map((text, i) => {
            const Icon = [Target, MousePointerClick, NotebookPen][i];
            return (
              <article className="go-panel" key={text}>
                <span>
                  <Icon size={29} />
                </span>
                <b>Step {i + 1}</b>
                <p>{text}</p>
              </article>
            );
          })}
        </div>
        <p>
          Recommended service · <strong>{plan.service}</strong>
        </p>
      </section>
      <section className="go-book">
        <h2>Let’s Fix This Together.</h2>
        <p>
          Book a free 30-minute strategy call and we’ll walk through your biggest opportunities to
          generate more leads and book more jobs.
        </p>
        <ul>
          {[
            "Where your marketing may be losing customers",
            "Which marketing channel fits your business",
            "What you should prioritise next",
            "How to make better use of your marketing budget",
          ].map((t) => (
            <li key={t}>
              <Check size={18} />
              {t}
            </li>
          ))}
        </ul>
        <Calendar sticky />
      </section>
    </>
  );
}

export default function Assessment() {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState<number[]>(Array(7).fill(-1));
  const [currency, setCurrency] = useState<Submission["currency"]>("USD");
  const [phase, setPhase] = useState(0);
  const [plan, setPlan] = useState<Plan>();
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState("");
  const [draft, setDraft] = useState<Submission>();
  const [saved, setSaved] = useState(false);
  const [consent, setConsent] = useState(false);
  const fieldsRef = useRef<Record<string, string>>({});
  const lock = useRef(false);
  const main = useRef<HTMLDivElement>(null);
  const viewed = useRef(false);
  const milestones = useRef(new Set<string>());
  function trackOnce(event: Parameters<typeof track>[0], question?: number) {
    const id = event + (question ?? "");
    if (milestones.current.has(id)) return;
    milestones.current.add(id);
    track(event, question);
  }
  const attribution = useRef<Submission["attribution"]>({});
  const progress = step >= 0 && step < 7;
  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    const params = new URLSearchParams(location.search);
    for (const key of utmKeys)
      attribution.current[key] = (params.get(key) || "")
        .replace(/[<>\r\n]/g, "")
        .trim()
        .slice(0, 120);
    if (
      !attribution.current.utm_source &&
      document.referrer &&
      /(^|\.)instagram\.com$/.test(new URL(document.referrer).hostname)
    )
      attribution.current.utm_source = "instagram";
    track("grow_page_view");
  }, []);
  useEffect(() => {
    if (step === 8) trackOnce("lead_form_viewed");
    if (step === 9) trackOnce("assessment_results_viewed");
    if (step !== -1) {
      window.scrollTo({ top: 0, behavior: "instant" });
      main.current?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
    }
    if (step !== 7) return;
    const timers = [
      setTimeout(() => {
        setPlan(assess(answers, currency));
        setPhase(1);
      }, 450),
      setTimeout(() => setPhase(2), 950),
      setTimeout(() => setStep(8), 1500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [step]); // eslint-disable-line react-hooks/exhaustive-deps

  function advance() {
    if (answers[step] < 0) return;
    trackOnce("assessment_step_completed", step + 1);
    if (step === 6) {
      trackOnce("assessment_completed");
      setPhase(0);
    }
    setStep(step + 1);
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (lock.current) return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = contactSchema.safeParse({ ...data, marketingConsent: consent });
    setFailure("");
    if (!parsed.success) {
      const messages: Record<string, string> = {};
      for (const issue of parsed.error.issues) messages[String(issue.path[0])] = issue.message;
      setErrors(messages);
      e.currentTarget
        .querySelector<HTMLInputElement>('[name="' + Object.keys(messages)[0] + '"]')
        ?.focus();
      return;
    }
    setErrors({});
    lock.current = true;
    setBusy(true);
    const submission: Submission = {
      submissionId: draft?.submissionId ?? crypto.randomUUID(),
      contact: parsed.data,
      answers,
      currency,
      attribution: attribution.current,
    };
    setDraft(submission);
    try {
      const res = await fetch("/api/grow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) {
        if (res.status === 400 || res.status === 403) {
          setFailure("Please check your details and try again.");
          return;
        }
        throw Error();
      }
      const delivery = await res.json();
      if (
        delivery.delivery === "web3forms" &&
        delivery.fields?.submissionId === submission.submissionId
      ) {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...delivery.fields, access_key: WEB3FORMS_ACCESS_KEY }),
          signal: AbortSignal.timeout(15000),
        });
        if (!response.ok || (await response.json()).success !== true) throw Error();
      } else if (delivery.saved !== true) {
        throw Error();
      }
      setSaved(true);
      track("generate_lead");
      setStep(9);
    } catch {
      setFailure("We couldn’t confirm delivery. Retry or view your plan without sending again.");
    } finally {
      setBusy(false);
      lock.current = false;
    }
  }
  return (
    <div className="grow" ref={main}>
      <header className="go-top">
        <Link href="/" prefetch={false}>
          <Logo markClassName="size-9" />
        </Link>
        <span>
          <Clock3 size={16} /> {step === 9 ? "Check complete" : "About 2 minutes"}
        </span>
      </header>
      <div key={progress ? 0 : step} className="go-scene">
        {step === -1 && (
          <section className="go-hero">
            <div>
              <p className="go-kicker">Free marketing check for local businesses</p>
              <h1>
                Where Are You
                <br />
                <span>
                  Losing Jobs?
                  <svg viewBox="0 0 380 24" fill="none" aria-hidden="true">
                    <path
                      d="M5 17Q145 -4 374 10Q228 8 114 20"
                      stroke="#ff7300"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      pathLength="1"
                    />
                  </svg>
                </span>
              </h1>
              <p>
                Answer 7 quick questions and discover 3 ways to turn more leads into paying
                customers.
              </p>
              <button
                className="go-btn"
                onClick={() => {
                  trackOnce("assessment_started");
                  setStep(0);
                }}
              >
                Start My Free Check <ArrowRight />
              </button>
              <small>
                Free <i /> 7 Questions <i /> Instant Results
              </small>
              <Calendar />
            </div>
            <Owner />
          </section>
        )}
        {progress && (
          <section className="go-panel go-quiz">
            <div className="go-between">
              <button className="go-text" onClick={() => setStep(step - 1)}>
                <ArrowLeft size={18} />
                Back
              </button>
              <b>Question {step + 1} of 7</b>
            </div>
            <div
              className="go-track"
              role="progressbar"
              aria-label="Quiz progress"
              aria-valuenow={step + 1}
              aria-valuemin={0}
              aria-valuemax={7}
            >
              <div style={{ width: ((step + 1) / 7) * 100 + "%" }} />
            </div>
            <h1 id="question" tabIndex={-1}>
              {questions[step][0]}
            </h1>
            {step === 4 && (
              <label>
                Currency{" "}
                <select
                  value={currency}
                  onChange={(e) => {
                    setCurrency(e.target.value as Submission["currency"]);
                    setDraft(undefined);
                  }}
                >
                  {currencies.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
            )}
            <div
              key={step}
              className={step === 0 ? "go-options trades" : "go-options"}
              data-clarity-mask="true"
              role="radiogroup"
              aria-labelledby="question"
            >
              {questions[step][1].map((label, i) => {
                const Icon = icons[i],
                  selected = answers[step] === i;
                return (
                  <label key={label} className={selected ? "chosen" : ""}>
                    <input
                      type="radio"
                      className="sr-only"
                      name="choice"
                      checked={selected}
                      onChange={() => {
                        setAnswers(answers.map((v, n) => (n === step ? i : v)));
                        setDraft(undefined);
                      }}
                    />
                    {step === 0 && <Icon size={23} />}
                    {step === 4 && i > 0 ? currency + " · " : ""}
                    {label}
                    <span>{selected && <Check size={14} strokeWidth={4} />}</span>
                  </label>
                );
              })}
            </div>
            <button className="go-btn" disabled={answers[step] < 0} onClick={advance}>
              Continue <ArrowRight />
            </button>
          </section>
        )}
        {step === 7 && (
          <section className="go-panel go-loading" role="status">
            <LoaderCircle />
            <h1 tabIndex={-1}>{messages[phase]}</h1>
          </section>
        )}
        {step === 8 && plan && (
          <section className="go-panel go-quiz">
            <button
              disabled={busy}
              className="go-text"
              onClick={() => {
                setFailure("");
                setStep(6);
              }}
            >
              <ArrowLeft size={18} />
              Edit answers
            </button>
            <p className="go-preview" data-clarity-mask="true">
              <Sparkles />
              Your best next step · {plan.opportunity}
            </p>
            <h1 tabIndex={-1}>Your Free Growth Plan Is Ready!</h1>
            <p>Enter your details to unlock your personalised recommendations.</p>
            <form onSubmit={submit} className="go-form" data-clarity-mask="true">
              {fields.map(([name, label, type, auto], i) => (
                <label key={name}>
                  {label}
                  {i > 3 ? " (optional)" : ""}
                  <input
                    name={name}
                    required={i < 4}
                    type={type}
                    autoComplete={auto}
                    defaultValue={fieldsRef.current[name]}
                    placeholder={
                      type === "tel"
                        ? "+1 555 123 4567"
                        : type === "url"
                          ? "https://example.com"
                          : ""
                    }
                    maxLength={type === "url" ? 500 : type === "email" ? 254 : 120}
                    disabled={busy}
                    aria-invalid={!!errors[name]}
                    aria-describedby={errors[name] ? name + "-error" : undefined}
                    onChange={(e) => {
                      fieldsRef.current[name] = e.target.value;
                      setErrors({ ...errors, [name]: "" });
                      setDraft(undefined);
                      setFailure("");
                    }}
                  />
                  {errors[name] && (
                    <em role="alert" id={name + "-error"}>
                      {errors[name]}
                    </em>
                  )}
                </label>
              ))}
              <input
                name="fax"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="sr-only"
              />
              <label className="go-consent">
                <input
                  type="checkbox"
                  disabled={busy}
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    setDraft(undefined);
                    setFailure("");
                  }}
                />
                Email me future marketing tips and offers (optional).
              </label>
              <button className="go-btn" disabled={busy}>
                {busy ? "Sending…" : "Show My Growth Plan"}
                <ArrowRight />
              </button>
              {failure && (
                <div className="go-failure" role="alert">
                  {failure}
                  {draft && (
                    <button type="button" className="go-text" onClick={() => setStep(9)}>
                      View my plan anyway <ArrowRight />
                    </button>
                  )}
                </div>
              )}
              <div className="go-privacy">
                <LockKeyhole size={16} />{" "}
                <a
                  href={privacy || "#assessment-privacy"}
                  target={privacy ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  {" "}
                  {privacy ? "Privacy policy" : "Assessment privacy notice"}
                </a>
              </div>
              {!privacy && (
                <p id="assessment-privacy">
                  We use your details, answers and campaign source to prepare your plan and follow
                  up on your request. Web3Forms or our CRM processes your submission. Future
                  marketing emails are optional. We use Microsoft Clarity to understand how visitors
                  use this check.{" "}
                  <a href="/contact" target="_blank" rel="noreferrer">
                    Contact us about your data
                  </a>
                  .
                </p>
              )}
            </form>
          </section>
        )}
        {step === 9 && draft && plan && (
          <section className="go-results" data-clarity-mask="true">
            {!saved && (
              <div className="go-failure">
                Delivery unconfirmed. This plan is available in your browser.{" "}
                <button className="go-text" onClick={() => setStep(8)}>
                  Retry submission
                </button>
              </div>
            )}
            <Results plan={plan} submission={draft} />
          </section>
        )}
      </div>
      {(step === -1 || step === 9) && <Library />}
      <div className="go-foot">
        <ShieldCheck size={17} /> Free self-assessment by GetLeadLocal
      </div>
    </div>
  );
}
