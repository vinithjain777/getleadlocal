import { generateMetadata as buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { CALENDLY_URL } from "@/lib/constants";

export const metadata = buildMetadata({
  title: "Digital Marketing Packages for Contractors",
  description: "Compare GetLeadLocal website, local SEO, and advertising packages for local service businesses.",
  url: "https://getleadlocal.com/pricing",
});

const plans = [
  {
    name: "Starter", price: "$297", description: "For businesses that need a professional online presence.",
    features: ["Professional website with up to five core pages", "Mobile-responsive design", "Hosting, SSL, and website maintenance", "Contact and lead capture forms", "Basic CRM and lead notifications", "Basic on-page SEO", "Click-to-call and Google Maps integration where applicable"],
  },
  {
    name: "Growth", price: "$597", description: "For businesses looking to attract more local customers.",
    features: ["Everything in Starter", "Ongoing local SEO and Google Business Profile optimization", "Local keyword research", "Automated lead follow-ups and missed-call text-back", "Automated review requests and appointment booking", "CRM pipeline setup", "Monthly performance reporting"],
  },
  {
    name: "Scale", price: "$997", description: "For businesses ready to invest in customer acquisition.",
    features: ["Everything in Growth", "Google Ads or Meta Ads management for one platform", "Campaign strategy and dedicated landing pages", "Conversion tracking and ongoing campaign optimization", "Lead pipeline management", "Monthly strategy calls"],
  },
];

export default function PricingPage() {
  return (
    <main className="container-max pt-28 pb-20 md:pt-36">
      <header className="max-w-3xl mb-12">
        <h1 className="text-5xl font-bold mb-5">Digital Marketing Packages for Local Businesses</h1>
        <p className="text-xl">Digital marketing packages start at $297 USD per month. Choose Starter for a website and enquiry forms, Growth for ongoing local SEO and follow-up, or Scale to add one managed advertising platform.</p>
        <p className="mt-4">Already have a website? <Link className="underline font-semibold" href="/grow">Check where enquiries may be slipping away</Link> before choosing a plan.</p>
      </header>
      <div className="grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <section key={plan.name} className="card flex flex-col p-7">
            {plan.name === "Growth" && <p className="font-semibold mb-3">Recommended</p>}
            <h2 className="text-3xl font-bold">{plan.name}</h2>
            <p className="text-3xl font-bold mt-4">{plan.price}<span className="text-base font-normal"> / month USD</span></p>
            <p className="mt-4">{plan.description}</p>
            <ul className="list-disc pl-5 my-6 space-y-2 flex-1">{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <a className="btn-primary" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              {plan.name === "Starter" ? "Get Started" : plan.name === "Growth" ? "Book a Growth Consultation" : "Book a Strategy Call"}
            </a>
          </section>
        ))}
      </div>
      <section className="max-w-3xl mt-12 space-y-4">
        <h2 className="text-3xl font-bold">What to know before you choose</h2>
        <p>Prices are in US dollars. Advertising spend and applicable taxes are separate. Third-party messaging, calling, and software usage charges may apply. Work outside your package may require a separate quote.</p>
        <p>Results vary by market, competition, budget, and other factors. Ask about cancellation, setup fees, and website ownership before you commit. These terms will be provided in your proposal.</p>
        <h2 className="text-3xl font-bold">What will the first month cost?</h2>
        <p>For example, Scale at $997 plus an illustrative $800 media budget comes to $1,797 before taxes, any setup work and usage charges. Ask us to separate launch costs from the recurring total in your proposal.</p>
        <ul className="space-y-3 font-semibold underline">
          <li><Link href="/blog/how-much-does-local-seo-cost">Compare local SEO pricing and scope</Link></li>
          <li><Link href="/blog/lead-generation-pricing">Compare lead costs per completed job</Link></li>
          <li><Link href="/blog/google-ads-agency-pricing">Understand Google Ads agency fees</Link></li>
          <li><Link href="/marketing-automation-for-contractors">See how quote reminders work</Link></li>
        </ul>
        <Link className="underline font-semibold" href="/contact">Ask a question about a package</Link>
      </section>
    </main>
  );
}
