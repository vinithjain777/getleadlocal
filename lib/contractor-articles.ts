import type { BlogPost } from "./blog-posts";

const byline = { author: "GetLeadLocal", date: "Dec 26, 2026", readTime: "2 min read" };
const pricing = {
  label: "Compare GetLeadLocal packages",
  href: "/pricing",
  description: "See which monthly plans include website care, local SEO or advertising.",
};
const ads = {
  label: "Google Ads management",
  href: "/services/google-ads",
  description: "Discuss campaign setup, tracking and ongoing management for your service area.",
};

export const CONTRACTOR_ARTICLES: BlogPost[] = [
  {
    ...byline,
    id: 24,
    slug: "angi-leads-cost",
    category: "Lead Generation",
    title: "Angi Leads Cost for Contractors per Booked Job",
    description:
      "Use your Angi quote or invoice to compare lead charges, credits and completed jobs with the cost of running your own local campaigns.",
    intro:
      "Angi leads cost your business money even when a request never becomes a job under a pay-per-lead agreement. To decide whether the channel works for you, start with the fees in your own agreement and the jobs your team completed.",
    sections: [
      {
        heading: "Which price applies to your business?",
        paragraphs: [
          "Ask for the written offer for your trade, locations and account type. A number quoted to another contractor may cover a different service or billing arrangement. We found no single rate in the public terms that you could apply to every job.",
        ],
        list: [
          "What triggers a charge and how can you see the price?",
          "Which fees continue during a slow month?",
          "How does the budget handle a final lead that crosses the limit?",
          "Which requests can you dispute, by when, and what evidence is required?",
        ],
      },
      {
        heading: "Reconcile one month of requests",
        paragraphs: [
          "List each billed request once. Match it to a call, estimate and completed job. Keep wrong numbers and out-of-area calls in the cost total unless you actually received a credit. Include the share of any fixed fee that belongs to the same period.",
        ],
      },
      {
        heading: "A sample contractor invoice",
        paragraphs: [
          "Imagine $600 in request charges, $60 in approved credits and $60 in allocated fixed costs. That leaves $600 for the month. These are illustrative amounts, not published Angi prices.",
        ],
        list: [
          "20 billed requests cost $30 each on average.",
          "12 suitable requests cost $50 each.",
          "Four completed jobs cost $150 each to acquire.",
        ],
      },
      {
        heading: "Compare jobs with similar margins",
        paragraphs: [
          "If a small repair contributes $120 after direct job costs, a $150 acquisition cost leaves a $30 shortfall before overhead. A larger project may support that cost. Separate the two before deciding which requests to keep.",
        ],
      },
      {
        heading: "Compare the next dollar you spend",
        paragraphs: [
          "Use the same time window for a Google Ads campaign. Include the agency fee and ad spend, remove repeat contacts, and wait for open estimates to close. If no jobs closed, report total spending and zero jobs. There is no meaningful cost per completed job yet.",
        ],
      },
    ],
    source: {
      label: "Angi Legal Center · professional terms and lead charges",
      href: "https://legal.angi.com/",
      checked: "Dec 26, 2026",
    },
    relatedLinks: [
      ads,
      {
        label: "Google Ads agency pricing",
        href: "/blog/google-ads-agency-pricing",
        description: "Compare total campaign costs using a sample agency quote.",
      },
    ],
    conclusion:
      "Bring a summary of your channel costs and completed jobs. We can help compare your paid lead sources with a campaign that sends calls directly to your business.",
  },
  {
    ...byline,
    id: 25,
    slug: "how-to-follow-up-on-a-quote",
    category: "Automation",
    title: "How to Follow Up on a Quote Without Pressuring Customers",
    description:
      "Use three contractor follow-up messages after sending an estimate. Set a next step, assign responsibility and stop reminders when the customer responds.",
    intro:
      "How to follow up on a quote depends on what you agreed during the visit. If a homeowner needs to talk to a partner on Friday, put Monday on your calendar. A reminder the next morning would be premature.",
    sections: [
      {
        heading: "Agree on the next conversation",
        paragraphs: [
          "Before leaving, ask who needs a copy and whether they prefer a call or email. Record the estimate number, preferred channel, decision date and person responsible. The times below are examples for a painting estimate.",
        ],
      },
      {
        heading: "When you send the estimate",
        paragraphs: [
          "“Hi Jordan, I’ve sent the estimate for the living room and hallway. The first option covers the walls. The second includes trim. Would you like me to explain the difference when we speak on Monday?”",
          "Attach the correct version and check that any photos or links work without an account.",
        ],
      },
      {
        heading: "On the agreed day",
        paragraphs: [
          "“Hi Jordan, did the two options cover the work you had in mind? If the trim is the sticking point, I can show you what changes if we leave it for later.”",
          "A customer who asks about preparation needs a specific answer. Pause your scheduled follow-ups while you resolve it.",
        ],
      },
      {
        heading: "When the decision is still open",
        paragraphs: [
          "“Hi Jordan, should I keep this estimate open, check back next month or close it for now? I’m happy to work around your plans.”",
          "If the customer declines, close the record. If they ask for next month, set one dated task. Avoid implying you are holding a slot unless you really are.",
        ],
      },
      {
        heading: "Test the handoff in your CRM",
        paragraphs: [
          "Create a sample estimate and schedule a reminder. Reply from the test account before the due date. Confirm that the reminder stops and the estimator receives the reply. Repeat for a booking and a decline. Review overdue estimates weekly with one owner per record.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Marketing automation for contractors",
        href: "/marketing-automation-for-contractors",
        description: "Plan reminders around your existing quote process.",
      },
      {
        label: "GoHighLevel CRM guide",
        href: "/blog/gohighlevel-crm",
        description: "See how to organize incoming requests and estimates.",
      },
    ],
    conclusion:
      "Start with five outstanding quotes. Give each one a next action and an owner before adding another automated message.",
  },
  {
    ...byline,
    id: 26,
    slug: "google-ads-agency-pricing",
    category: "Google Ads",
    title: "Google Ads Agency Pricing for Local Businesses",
    description:
      "Compare setup fees, management fees and media spend. See a worked contractor budget and calculate how much each booked job would need to contribute.",
    intro:
      "Google Ads agency pricing is only part of the cost of winning a job. Ask for two totals before you sign anything. How much will leave your account in month one, and how much will a normal month cost?",
    sections: [
      {
        heading: "Separate the three charges",
        paragraphs: [
          "A contractor comparing proposals should be able to put each charge in one of these groups.",
        ],
        list: [
          "Setup covers agreed launch work such as campaign structure, a landing page or tracking tests. Ask which items are included.",
          "Management covers ongoing work such as search term review, location changes and lead reporting. Check whether the fee is fixed or changes with spending.",
          "Media spend buys advertising. Confirm who pays Google and who can change the budget.",
        ],
      },
      {
        heading: "Compare a flat fee with a percentage",
        paragraphs: [
          "Suppose one proposal charges $500 monthly and another charges 15% of spend with a $350 minimum. At $2,000 of spend the second fee is $350. At $4,000 it becomes $600. Compare what each agency will actually do at both levels. These are sample quotes.",
        ],
      },
      {
        heading: "Work through a first-month budget",
        paragraphs: [
          "Using the flat fee, $2,000 in ads plus $500 management and a hypothetical $300 setup charge totals $2,800 in month one. A later month costs $2,500 before taxes and optional tools. If ten jobs are booked, the ongoing cost is $250 per booking. If two cancel, the cost rises to $312.50 per completed job.",
        ],
      },
      {
        heading: "What GetLeadLocal includes",
        paragraphs: [
          "Our Scale package is $997 USD per month and includes management of one advertising platform alongside the website and local SEO work listed on our pricing page. It is a bundled price. Media spend is separate. Confirm setup, usage charges and any extra work in your proposal.",
        ],
      },
      {
        heading: "Ask to see a useful monthly report",
        paragraphs: [
          "Request a sample showing spend, suitable calls, quotes, bookings and completed jobs by service. Ask who reviews missed calls, how repeated enquiries are counted and which decisions your team needs to make next month.",
        ],
      },
    ],
    relatedLinks: [
      pricing,
      ads,
      {
        label: "Angi leads cost",
        href: "/blog/angi-leads-cost",
        description: "Compare paid requests with managed campaigns.",
      },
    ],
    conclusion:
      "Bring your service area, target jobs and spending limit. We can separate the management scope from the budget you want to put into ads.",
  },
  {
    ...byline,
    id: 27,
    slug: "seo-vs-ppc",
    category: "Digital Marketing",
    title: "SEO vs PPC for Contractors Who Need Local Jobs",
    description:
      "Choose between local search optimization and paid search for urgent repairs, planned projects and recurring work. Compare timing, cost and booked jobs.",
    intro:
      "SEO vs PPC is a scheduling decision for a contractor. A plumber with open repair slots tomorrow has a different problem from a remodeler building a pipeline for next season. Start with the work you have capacity to deliver.",
    sections: [
      {
        heading: "When calls are needed this week",
        paragraphs: [
          "Paid search can put a specific offer in front of people looking for help once a campaign is running. For an urgent leak, send the customer to a page with the service area, current phone hours and a clear call button. If no one can answer after six, plan the schedule around that limit.",
        ],
      },
      {
        heading: "When customers compare several companies",
        paragraphs: [
          "For a kitchen renovation, customers may want to see completed projects, typical steps and what an estimate includes before they call. A detailed service page can answer those questions for search visitors and referrals. Local SEO takes time, and there is no fixed date when a page will start bringing work.",
        ],
      },
      {
        heading: "Which costs continue?",
        paragraphs: [
          "Paid clicks require a media budget. Allow for management, a relevant destination page and call tracking too. Organic visits carry no per-click media charge, but staff time, writing, technical work and keeping business details accurate still have a cost.",
        ],
      },
      {
        heading: "Make a fair comparison",
        paragraphs: [
          "Imagine you spend $1,200 on ads and management for six completed repairs. That is $200 per repair. A $600 SEO effort associated with three completed repairs also works out to $200 each. The numbers are illustrative. Check job value, how each visitor first found you and whether earlier work contributed before changing either budget.",
        ],
      },
      {
        heading: "Choose a starting point",
        paragraphs: [
          "If you already get calls but miss them, fix the response process first. If your office can take calls and a profitable service has open slots, consider a tightly limited paid test. If repeat questions slow every sale, build the service page and collect examples of completed work.",
        ],
        list: [
          "Pick one service and a realistic travel area.",
          "Record enquiries, quoted jobs, cancellations and completed work by source.",
          "Compare the same kind of job after customers have had time to decide.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Local SEO services",
        href: "/services/local-seo",
        description: "Plan improvements to your website and business profile.",
      },
      ads,
    ],
    conclusion:
      "Bring one job type and your next available date to a strategy call. We can help choose a channel and a practical way to measure it.",
  },
];
