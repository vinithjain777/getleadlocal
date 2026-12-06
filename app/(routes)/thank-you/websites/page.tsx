import Link from "next/link";
import { CALENDLY_URL } from "@/lib/constants";
import { Logo } from "@/components/logo";
import "../../websites/websites.css";

export const metadata = { title: "Website Demo Request | GetLeadLocal", robots: { index: false, follow: false } };

export default function WebsiteThanks() {
  return <div className="demo-page">
    <header className="demo-header"><div className="demo-wrap demo-header-inner"><Logo /></div></header>
    <main className="demo-section"><div className="demo-wrap">
      <p className="demo-eyebrow">THANK YOU</p>
      <h1>Your Website Demo Request Has Been Received!</h1>
      <p className="demo-section-intro">Thank you for telling us about your business. We will review your information and contact you about the next steps.</p>
      <a href={CALENDLY_URL} className="demo-button" target="_blank" rel="noopener noreferrer">Book a Call</a>
      <p className="mt-6"><Link href="https://getleadlocal.com/" className="underline">Return to GetLeadLocal</Link></p>
    </div></main>
  </div>;
}
