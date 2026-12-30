import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { CALENDLY_URL, SITE_CONFIG } from "@/lib/constants";
import type { LocalAgencyPage } from "@/lib/local-agency-pages";

export function LocalAgencyLanding({ page }: { page: LocalAgencyPage }) {
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: page.title, href: "/" + page.slug },
  ];
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(({ name, href }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: SITE_CONFIG.url + href,
    })),
  };
  return (
    <article className="marketing-guide pt-28 pb-24 md:pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c"),
      }} />
      <div className="container-max">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm mb-8">
          {crumbs.slice(0, -1).map(({name, href}) => (
            <span key={href} className="flex items-center gap-2">
              <Link href={href} className="underline underline-offset-4">{name}</Link>
              <ChevronRight size={14} aria-hidden />
            </span>
          ))}
          <span aria-current="page" className="truncate">{page.title}</span>
        </nav>
        <div className="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-10 lg:gap-16 items-center mb-16">
          <header>
            <h1 className="mb-6">{page.title}</h1>
            <p className="text-lg md:text-xl leading-relaxed mb-7 text-slate-600">{page.intro}</p>
            <div className="flex flex-wrap items-center gap-6">
              <Link className="btn-primary" href="/contact">{page.action}<ArrowUpRight size={18} aria-hidden /></Link>
              <Link className="font-bold underline underline-offset-4" href="/pricing">View pricing</Link>
              <Link className="font-semibold underline underline-offset-4" href="/grow">Take the free marketing check</Link>
            </div>
          </header>
          <nav aria-label="On this page" className="brand-feature-panel p-6">
            <p className="font-bold text-xs uppercase tracking-widest mb-3">On this page</p>
            {page.sections.map(({ heading }, index) => (
              <a key={heading} href={"#step-" + (index + 1)}
                className="flex gap-3 items-center border-t py-3 text-sm font-semibold hover:underline underline-offset-4">
                <span className="text-slate-600 font-mono">0{index + 1}</span>{heading}
              </a>
            ))}
          </nav>
        </div>
        <div className="max-w-4xl mx-auto">
          {page.brief && (
            <aside className="mb-10 rounded-2xl bg-white border-2 border-navy-900 p-5 md:p-8" aria-label={page.brief.label}>
              <p className="text-sm font-bold uppercase tracking-wide">{page.brief.label}</p>
              <h2 className="my-4 text-2xl font-bold">{page.brief.headline}</h2>
              <dl>
                {page.brief.items.map(({ question, answer }) => (
                  <div key={question} className="grid sm:grid-cols-2 gap-1 sm:gap-6 border-t py-3">
                    <dt className="font-semibold">{question}</dt>
                    <dd>{answer}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          )}
          {page.sections.map(({ heading, copy, link }, index) => (
            <section key={heading} id={"step-" + (index + 1)}
              className="scroll-mt-24 border-t border-current py-8 sm:flex gap-6">
              <span className="guide-step shrink-0" aria-hidden>0{index + 1}</span>
              <div>
                <h2 className="text-3xl mb-3">{heading}</h2>
                <p className="text-lg leading-relaxed text-slate-600">{copy}</p>
                {link && (
                  <Link href={link.href} className="inline-block mt-4 font-semibold underline underline-offset-4">
                    {link.label}
                  </Link>
                )}
              </div>
            </section>
          ))}
          <div className="mt-6 bg-navy-900 rounded-2xl p-7 md:p-10">
            <p className="text-3xl font-bold mb-3">Which jobs would you like to book more often?</p>
            <p className="mb-6">Tell us what you do and where you work. We’ll discuss which service fits your budget and how to track requests that turn into jobs.</p>
            <div className="flex flex-wrap items-center gap-6">
              <a className="btn-primary" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                Book a free strategy call <ArrowUpRight size={18} aria-hidden />
              </a>
              <Link className="font-semibold text-white underline underline-offset-4" href="/contact">
                Request a proposal
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
