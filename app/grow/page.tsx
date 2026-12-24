import { generateMetadata } from "@/lib/seo";
import Assessment from "./assessment";
import "./grow.css";

const title = "Free Local Business Marketing Assessment";
export const metadata = {
  ...generateMetadata({
    title: title + " | GetLeadLocal",
    description:
      "Find out where your local business may be losing customers. Take a free marketing assessment and get three personalised recommendations.",
    url: "https://getleadlocal.com/grow",
  }),
  title: { absolute: title + " | GetLeadLocal" },
};
export default function Grow() {
  return <Assessment />;
}
