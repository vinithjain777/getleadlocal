import { generateMetadata as buildMetadata } from "@/lib/seo";
import { AgencyHome } from "@/components/agency-home";

export const metadata = buildMetadata({
  title: "Local Marketing Agency for Home Service Businesses",
  description: "Get more calls and quote requests for your local business with website design, local SEO, Google Ads and Facebook ads. Book a free strategy call.",
});

export default function Home() {
  return <AgencyHome />;
}
