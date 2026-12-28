import { Calendar as BookingCalendar } from "@/app/grow/extras";
import { RelatedMarketingGuides } from "@/components/related-marketing-guides";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import {
  BarChart3,
  Bot,
  MapPin,
  Megaphone,
  MousePointerClick,
  Workflow,
  Wrench,
} from "lucide-react";
import { FadeUp } from "@/components/animations";
import { VisualPanel } from "@/components/visual-panel";
import { articleDate, BLOG_POSTS, getBlogPost, relatedBlogPosts } from "@/lib/blog-posts";
import { SITE_CONFIG } from "@/lib/constants";

const CATEGORY_ICONS: Record<string, typeof Megaphone> = {
  "Google Ads": Megaphone,
  "Local SEO": MapPin,
  "Digital Marketing": BarChart3,
  Automation: Workflow,
  Conversion: MousePointerClick,
  AI: Bot,
  "Plumbing Marketing": Wrench,
};

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const canonical = `${SITE_CONFIG.url}/blog/${post.slug}`;
  const publishedTime = articleDate(post.date).toISOString();

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: canonical,
      type: "article",
      publishedTime,
      modifiedTime: articleDate(post.updated ?? post.date).toISOString(),
      authors: [`${SITE_CONFIG.url}/about`],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const Icon = CATEGORY_ICONS[post.category] || Megaphone;
  const relatedPosts = relatedBlogPosts(post);
  const sources = post.sources ?? (post.source ? [post.source] : []);
  const canonical = `${SITE_CONFIG.url}/blog/${post.slug}`;

  return (
    <main className="brand-article pt-24 md:pt-32 pb-12">
      <div className="container-max max-w-3xl">
        <FadeUp>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 mb-8 hover:gap-3 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </FadeUp>

        <FadeUp>
          <p className="text-xs font-semibold text-primary-600 uppercase mb-3">{post.category}</p>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 mb-10">
            <Link href="/about" className="font-medium hover:text-primary-600">
              {post.author}
            </Link>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {post.updated ? "Updated " + post.updated : post.date}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {post.readTime}
            </div>
          </div>
        </FadeUp>

        <FadeUp>
          <div className="relative h-64 md:h-80 rounded-xl overflow-hidden mb-12">
            <VisualPanel icon={Icon} size="lg" label={post.category} />
          </div>
        </FadeUp>

        <FadeUp>
          <p className="text-xl text-slate-600 leading-relaxed mb-5">{post.intro}</p>
          <Link href="/grow" className="inline-flex items-center gap-2 font-bold underline underline-offset-4 mb-10">
            Take the free 7-question marketing check <ArrowRight size={18} aria-hidden />
          </Link>
        </FadeUp>

        {post.comparison && (
          <section className="mb-12" aria-labelledby="compare-options">
            <h2 id="compare-options" className="text-2xl font-bold mb-5">Compare your options</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {post.comparison.map(({ option, fit, check }) => (
                <div key={option} className="rounded-xl border-2 border-navy-900 bg-white p-5">
                  <h3 className="text-xl font-bold mb-2">{option}</h3>
                  <p className="mb-3">{fit}</p>
                  <p className="text-sm leading-relaxed border-t pt-3">{check}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        {post.sections.map((section, idx) => (
          <FadeUp key={idx}>
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">{section.heading}</h2>
              {section.paragraphs.map((paragraph, pIdx) => (
                <p key={pIdx} className="text-slate-600 leading-relaxed mb-4">
                  {paragraph}
                </p>
              ))}
              {section.list && (
                <ul className="space-y-2 mt-2">
                  {section.list.map((item, lIdx) => (
                    <li key={lIdx} className="flex gap-3 text-slate-600 leading-relaxed">
                      <span className="text-primary-600 font-bold">{lIdx + 1}.</span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </FadeUp>
        ))}

        {sources.length > 0 && (
          <aside className="mb-8 text-sm" aria-label="Sources">
            <h2 className="font-bold mb-2">Sources</h2>
            <ul className="space-y-2">
              {sources.map(({ href, label, checked }) => (
                <li key={href}>
                  <a href={href} className="font-semibold underline">{label}</a>
                  {" "}· Checked {checked}
                </li>
              ))}
            </ul>
          </aside>
        )}
        {post.relatedLinks && post.relatedLinks.length > 0 && (
          <FadeUp>
            <aside className="mb-10 rounded-2xl border border-primary-100 bg-primary-50/60 p-6">
              <h2 className="mb-5 text-2xl font-bold text-slate-900">
                Next steps for your business
              </h2>
              <div className="space-y-4">
                {post.relatedLinks.map((item) => (
                  <Link key={item.href} href={item.href} className="group block">
                    <span className="inline-flex items-center gap-2 font-semibold text-primary-700 group-hover:text-primary-800">
                      {item.label}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </span>
                  </Link>
                ))}
              </div>
            </aside>
          </FadeUp>
        )}

        <FadeUp>
          <p className="text-slate-600 leading-relaxed mb-12">{post.conclusion}</p>
        </FadeUp>

        <FadeUp>
          <aside
            className="mb-12 border-y border-slate-200 py-10"
            aria-labelledby="related-guides-heading"
          >
            <h2 id="related-guides-heading" className="mb-6 text-2xl font-bold text-slate-900">
              Related Marketing Guides
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="rounded-xl border border-slate-200 p-5 transition-colors hover:border-primary-400"
                >
                  <span className="mb-2 block text-xs font-semibold uppercase text-primary-600">
                    {related.category}
                  </span>
                  <span className="font-semibold leading-snug text-slate-900">{related.title}</span>
                </Link>
              ))}
            </div>
          </aside>
        </FadeUp>

        <FadeUp>
          <div className="text-center bg-navy-900 rounded-2xl p-5 sm:p-10 text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">{post.callLabel ?? "Ready To Grow Your Business?"}</h2>
            <p className="text-slate-300 mb-6 max-w-xl mx-auto">
              Tell us which jobs you want more of. We’ll review your service area, budget and next steps on a free strategy call.
            </p>
            <BookingCalendar linkLabel="Book Your Free Strategy Call" />
          </div>
        </FadeUp>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.description,
            dateModified: articleDate(post.updated ?? post.date).toISOString(),
            datePublished: articleDate(post.date).toISOString(),
            mainEntityOfPage: canonical,
            author: {
              "@type": "Organization",
              name: "GetLeadLocal",
              url: `${SITE_CONFIG.url}/about`,
            },
            publisher: {
              "@type": "Organization",
              name: "GetLeadLocal",
              url: SITE_CONFIG.url,
            },
          }),
        }}
      />
      <RelatedMarketingGuides path={`/blog/${post.slug}`} />
    </main>
  );
}
