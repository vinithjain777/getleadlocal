import type { MetadataRoute } from "next";
import { articleDate, BLOG_POSTS } from "@/lib/blog-posts";
import { INDUSTRIES, SITE_CONFIG } from "@/lib/constants";
import { GOOGLE_ADS_PAGES } from "@/lib/google-ads-pages";
import { LOCAL_AGENCY_PAGES } from "@/lib/local-agency-pages";
import { GUIDE_CATEGORIES, MARKETING_GUIDES, GUIDE_DATE } from "@/lib/marketing-guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const corePaths = [
    "",
    "/grow",
    "/about",
    "/services",
    "/pricing",
    "/services/google-ads",
    "/services/meta-ads",
    "/services/local-seo",
    "/services/websites-for-small-businesses",
    "/industries",
    "/blog",
    "/contact",
    "/guides",
    ...LOCAL_AGENCY_PAGES.map((page) => `/${page.slug}`),
    ...Object.keys(GUIDE_CATEGORIES).map((category) => `/guides/${category}`),
  ];

  // Omit lastModified when the true content-update date is unknown. A fresh
  // timestamp on every deployment gives crawlers an inaccurate change signal.
  const corePages: MetadataRoute.Sitemap = corePaths.map((path) => ({
    url: `${SITE_CONFIG.url}${path}`,
  }));

  const googleAdsPages: MetadataRoute.Sitemap = GOOGLE_ADS_PAGES.map((page) => ({
    url: `${SITE_CONFIG.url}/${page.slug}`,
  }));

  const industryPages: MetadataRoute.Sitemap = INDUSTRIES.map((industry) => ({
    url: `${SITE_CONFIG.url}${industry.link}`,
  }));

  const blogPages: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_CONFIG.url}/blog/${post.slug}`,
    lastModified: articleDate(post.updated ?? post.date),
  }));

  const guidePages: MetadataRoute.Sitemap = MARKETING_GUIDES.map((page) => ({
    url: `${SITE_CONFIG.url}/${page.slug}`,
    lastModified: page.updated ?? page.published ?? GUIDE_DATE,
  }));
  return [...corePages, ...googleAdsPages, ...industryPages, ...blogPages, ...guidePages];
}
