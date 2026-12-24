"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ClipboardCheck,
  Megaphone,
  Calculator,
  PhoneCall,
  Wrench,
  Lightbulb,
  CalendarDays,
} from "lucide-react";
import { CALENDLY_URL } from "@/lib/constants";

type EventName =
  | "grow_page_view"
  | "assessment_started"
  | "assessment_step_completed"
  | "assessment_completed"
  | "lead_form_viewed"
  | "generate_lead"
  | "assessment_results_viewed"
  | "booking_button_clicked"
  | "appointment_booked"
  | "resource_downloaded";
export function track(event: EventName, step?: number) {
  if (
    navigator.doNotTrack === "1" ||
    (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl
  )
    return;
  // Only fixed event names and question numbers go to the Clarity queue.
  const { clarity } = window as Window & { clarity?: (action: "event", name: string) => void };
  const milestone = step ? "assessment_step_" + step + "_completed" : event;
  try {
    clarity?.("event", milestone);
  } catch {
    // A blocked recorder must never interrupt lead delivery or booking.
  }
  window.dispatchEvent(
    new CustomEvent("grow:analytics", { detail: { event, ...(step ? { step } : {}) } })
  );
}

export function Calendar({ sticky = false }: { sticky?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [open, setOpen] = useState(false);
  const booked = useRef(false);
  useEffect(() => {
    if (!open) return;
    const receive = (e: MessageEvent) => {
      if (
        e.origin !== new URL(CALENDLY_URL).origin ||
        !frame.current ||
        e.source !== frame.current.contentWindow
      )
        return;
      if (
        e.data?.event === "calendly.event_scheduled" &&
        e.data.payload?.event?.uri &&
        !booked.current
      ) {
        booked.current = true;
        track("appointment_booked");
      }
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [open]);
  const launch = () => {
    track("booking_button_clicked");
    setOpen(true);
    dialog.current?.showModal();
  };
  return (
    <>
      <button className={sticky ? "go-btn" : "go-text"} onClick={launch}>
        {sticky ? "Book My Free Strategy Call" : "Book a Free Strategy Call"}{" "}
        {sticky ? <ArrowRight /> : <ArrowUpRight size={17} />}
      </button>
      {sticky && (
        <div className="go-sticky">
          <button className="go-btn" onClick={launch}>
            <CalendarDays size={18} />
            Book my free call
          </button>
        </div>
      )}
      <dialog aria-label="Book a free strategy call" ref={dialog} onClose={() => setOpen(false)}>
        <div>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("booking_button_clicked")}
          >
            Open Calendly directly <ArrowUpRight size={16} />
          </a>
          <button onClick={() => dialog.current?.close()}>Close</button>
        </div>
        {open && (
          <iframe
            title="Choose a time on Calendly"
            ref={frame}
            src={
              CALENDLY_URL +
              "?embed_domain=" +
              encodeURIComponent(window.location.hostname) +
              "&embed_type=Inline"
            }
          />
        )}
      </dialog>
    </>
  );
}

const resources = [
  {
    name: "Website Audit Checklist",
    icon: ClipboardCheck,
    url: "/seo-checklist-for-local-small-business-websites",
    file: false,
  },
  {
    name: "Local Business Advertising Guide",
    icon: Megaphone,
    url: process.env.NEXT_PUBLIC_GROW_AD_GUIDE,
    file: true,
  },
  {
    name: "Facebook Ads Budget Calculator",
    icon: Calculator,
    url: process.env.NEXT_PUBLIC_GROW_BUDGET,
    file: false,
  },
  {
    name: "Missed Call Response Templates",
    icon: PhoneCall,
    url: process.env.NEXT_PUBLIC_GROW_TEMPLATES,
    file: true,
  },
  {
    name: "How to Get Your First 10 Plumbing Jobs",
    icon: Wrench,
    url: process.env.NEXT_PUBLIC_GROW_JOBS,
    file: true,
  },
  {
    name: "Five Facebook Ad Ideas for Plumbers",
    icon: Lightbulb,
    url: process.env.NEXT_PUBLIC_GROW_IDEAS,
    file: true,
  },
  {
    name: "Free Business Calculators",
    icon: Calculator,
    url: "https://localbizcalc.com",
    file: false,
  },
];
export function Library() {
  return (
    <section className="go-library">
      <h2>Free Tools &amp; Guides for Local Businesses</h2>
      <div>
        {resources.map(
          ({ name, icon: Icon, url, file }) =>
            url && (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (file) track("resource_downloaded");
                }}
              >
                <span>
                  <Icon size={26} />
                </span>
                {name}
                <ArrowUpRight size={19} />
              </a>
            )
        )}
      </div>
    </section>
  );
}
