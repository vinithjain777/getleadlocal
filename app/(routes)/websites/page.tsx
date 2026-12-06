import Link from "next/link";
import { ArrowRight, Check, Globe, Smartphone, ShieldCheck, MessageSquare, Search, MapPin, Phone, Layout, Settings, Users } from "lucide-react";
import { Logo } from "@/components/logo";
import { WebsiteDemoForm } from "@/components/website-demo-form";
import "./websites.css";

export const metadata = {
  title: "Website Design for Contractors | GetLeadLocal",
  description: "Get a professional website for your local service business. Request a free website concept from GetLeadLocal.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://go.getleadlocal.com/websites" },
  openGraph: { title: "Website Design for Contractors", description: "A professional website for your local service business, from $297 per month.", url: "https://go.getleadlocal.com/websites" },
};

const features = [
  [Layout, "Professional Website Design", "A website tailored to your business and industry."],
  [Globe, "Up to 5 Core Pages", "Home, About, Services, Gallery and Contact, or pages suited to your business."],
  [Smartphone, "Mobile-Friendly Design", "A responsive site for phones, tablets and desktops."],
  [ShieldCheck, "Website Hosting & SSL", "Managed hosting and secure HTTPS connections."],
  [Settings, "Website Maintenance", "Ongoing maintenance and technical support."],
  [MessageSquare, "Lead Capture Forms", "Make it easy for customers to request a quote."],
  [Search, "Basic Local SEO", "Page titles, descriptions and service-related content."],
  [Users, "Basic CRM Integration", "Keep track of incoming customer enquiries."],
  [Phone, "Click-to-Call", "Help mobile visitors contact your business."],
  [MapPin, "Google Maps Integration", "Show your location or service area where appropriate."],
] as const;
const industries = ["Roofing", "Flooring", "Plumbing", "HVAC", "Electrical", "Landscaping", "Construction", "Remodeling", "Painting", "Fencing", "Handyman", "Cleaning"];
const faqs = [
  ["What is included in the $297 monthly package?", "Website design for up to five core pages, hosting, SSL, maintenance, basic on-page SEO, forms, lead notifications and basic CRM integration."],
  ["Do I need to provide my own website content?", "Tell us about your services and share any business details and photos you want included. We’ll discuss content during onboarding."],
  ["Can I use my existing domain name?", "Yes. We can discuss connecting your existing domain and the access required."],
  ["Can you redesign my current website?", "Yes. We can review your existing website and agree on a redesign scope."],
  ["Will my website work on mobile devices?", "Yes. The package includes a responsive design for phones, tablets and desktops."],
  ["Can customers request quotes through my website?", "Yes. Your website includes a contact or quote request form."],
  ["Can I request website updates?", "Website maintenance is included. We’ll explain the scope of updates in your proposal."],
  ["How long does website development take?", "The timeline depends on the scope and the information available. We’ll agree on a schedule before starting."],
  ["Who owns my website?", "We’ll provide the applicable ownership terms in your proposal before you commit."],
  ["What happens if I cancel?", "We’ll provide the cancellation terms in your proposal before you commit."],
  ["How does the free website demo work?", "Share your business details and we’ll prepare a homepage concept for you to review before deciding."],
];

export default function WebsitesCampaign() {
  return <div className="demo-page">
    <header className="demo-header"><div className="demo-wrap demo-header-inner"><Link href="https://getleadlocal.com/" aria-label="GetLeadLocal home"><Logo /></Link><a className="demo-button demo-header-button" href="#request">Get My Free Website Demo</a></div></header>
    <main>
      <section className="demo-hero"><div className="demo-wrap demo-hero-grid"><div>
        <p className="demo-eyebrow">BUILT FOR CONTRACTORS &amp; LOCAL SERVICE BUSINESSES</p>
        <h1>We Build Your Website.<br /><span>You Focus on Running Your Business.</span></h1>
        <p className="demo-lead">Get a professional website designed to showcase your work, build customer trust and turn visitors into enquiries.</p>
        <p className="demo-price">Starting at $297<span>/month</span></p>
        <p className="demo-includes">Website Design + Hosting + Maintenance + Lead Capture</p>
        <a className="demo-button" href="#request">Get My Free Website Demo <ArrowRight size={18} /></a>
        <p className="demo-micro">See your website concept before you decide. No obligation.</p>
      </div><div className="demo-visual" aria-label="Illustrative contractor website concept">
        <div className="demo-browser"><div className="demo-browser-bar"><span /> <span /> <span /><small>Example website concept</small></div><div className="demo-preview"><p>SUMMIT <span>ROOFING</span></p><h2>Built to protect<br />what matters.</h2><p>Roofing services for your home and your neighborhood.</p><span className="demo-preview-cta">Request an estimate</span></div></div>
        <div className="demo-mobile"><div className="demo-mobile-screen"><strong>SUMMIT<br />ROOFING</strong><p>Built to protect what matters.</p><span>Get an estimate</span></div></div>
        <p className="demo-visual-caption">Illustrative design concept</p>
      </div></div></section>
      <section className="demo-section"><div className="demo-wrap"><p className="demo-eyebrow">YOUR WORK DESERVES TO BE SEEN</p><h2>Great Work Deserves a Great Website.</h2><p className="demo-section-intro">You work hard to deliver quality results for your customers. Your online presence should reflect the same quality.</p><div className="demo-problems">{["Customers cannot easily find your business online.", "Competitors have more professional websites.", "You rely heavily on referrals and Facebook.", "Your website makes it difficult to request a quote."].map((x) => <p key={x}>{x}</p>)}</div><p className="demo-closing">Let us handle your website while you focus on doing what you do best.</p></div></section>
      <section className="demo-section demo-soft"><div className="demo-wrap"><p className="demo-eyebrow">WHAT’S INCLUDED</p><h2>Everything Your Business Website Needs.<br />One Simple Monthly Price.</h2><div className="demo-features">{features.map(([Icon, title, copy]) => <article key={title}><Icon size={23} aria-hidden="true" /><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
      <section className="demo-section"><div className="demo-wrap"><p className="demo-eyebrow">MADE FOR LOCAL BUSINESSES</p><h2>Websites Built for Businesses Like Yours.</h2><p className="demo-section-intro">Show customers what you do, where you work and how to get in touch.</p><div className="demo-industries">{industries.map((industry) => <span key={industry}><Check size={17} />{industry}</span>)}</div><a className="demo-button" href="#request">Get a Website for My Business <ArrowRight size={18} /></a></div></section>
      <section className="demo-section demo-navy"><div className="demo-wrap"><p className="demo-eyebrow">A SIMPLE PROCESS</p><h2>From No Website to a Professional Online Presence.</h2><div className="demo-steps">{[["Tell Us About Your Business","Share your business name, services and service area."],["Get Your Free Website Concept","We prepare a homepage concept so you can see what your website could look like."],["Approve Your Design","Review the concept and agree on the final website scope."],["Launch Your Website","We build, launch and manage your website."]].map(([title, copy], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
      <section className="demo-section demo-soft"><div className="demo-wrap demo-pricing-layout"><div><p className="demo-eyebrow">WEBSITE STARTER</p><h2>Professional Websites. Simple Monthly Pricing.</h2><p className="demo-section-intro">A straightforward way to get your business online and keep your website running.</p></div><article className="demo-price-card"><p className="demo-eyebrow">WEBSITE STARTER</p><p className="demo-price">$297<span>/month USD</span></p><p>Professional website design and ongoing management.</p><ul>{["Up to 5 core pages", "Mobile-responsive design", "Hosting, SSL and maintenance", "Basic on-page SEO", "Quote forms and lead notifications", "Basic CRM integration", "Click-to-call and Google Maps integration"].map((x) => <li key={x}><Check size={17} />{x}</li>)}</ul><a href="#request" className="demo-button">Get My Free Website Demo</a><p className="demo-fine">Applicable taxes and third-party charges may apply. Setup fees, ownership and cancellation terms will be provided in your proposal.</p></article></div></section>
      <section className="demo-section"><div className="demo-wrap"><p className="demo-eyebrow">WHY GETLEADLOCAL</p><h2>More Than Just a Website Designer.</h2><p className="demo-section-intro">GetLeadLocal combines website development with practical digital marketing knowledge to build websites that support real business goals.</p><div className="demo-industries">{["Focused on local service businesses", "Designed for customer enquiries", "Monthly website management", "Direct communication", "Transparent pricing", "Simple, practical setup"].map((x) => <span key={x}><Check size={17} />{x}</span>)}</div></div></section>
      <section className="demo-section demo-request" id="request"><div className="demo-wrap demo-request-grid"><div><p className="demo-eyebrow">YOUR WEBSITE STARTS HERE</p><h2>See What Your New Website Could Look Like.</h2><p className="demo-section-intro">Tell us a little about your business and request your free website concept.</p><p>We’ll review your details and talk through what you want your website to do.</p></div><WebsiteDemoForm /></div></section>
      <section className="demo-section"><div className="demo-wrap demo-faq"><p className="demo-eyebrow">COMMON QUESTIONS</p><h2>Questions? We have answers.</h2>{faqs.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
      <section className="demo-section demo-navy"><div className="demo-wrap"><h2>Your Next Customer Could Be Looking for You Online.</h2><p className="demo-section-intro">Give your business a professional website that makes it easier for customers to discover your services and get in touch.</p><a className="demo-button" href="#request">Get My Free Website Demo <ArrowRight size={18} /></a><p className="demo-micro">Professional websites starting at $297/month.</p></div></section>
    </main>
    <footer className="demo-footer"><div className="demo-wrap"><Logo light /><p>Professional websites for contractors and local service businesses.</p><a href="https://getleadlocal.com/">Visit GetLeadLocal</a> <a href="https://getleadlocal.com/contact">Contact</a><p>© {new Date().getFullYear()} GetLeadLocal</p></div></footer>
    <a className="demo-sticky" href="#request">Get My Free Website Demo</a>
  </div>;
}
