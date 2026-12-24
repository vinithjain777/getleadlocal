import { z } from "zod";

export const questions = [
  [
    "What kind of business do you run?",
    [
      "Plumbing",
      "HVAC",
      "Roofing",
      "Electrical",
      "Flooring",
      "Landscaping",
      "Cleaning",
      "Painting",
      "Pest Control",
      "Bathroom & Kitchen Remodeling",
      "Other",
    ],
  ],
  [
    "What’s your biggest marketing challenge?",
    [
      "I’m not getting enough leads",
      "I’m getting low-quality leads",
      "My website isn’t generating enquiries",
      "My competitors rank higher on Google",
      "I’m wasting money on advertising",
      "I’m losing potential customers",
      "I’m starting a new business",
      "I’m not sure what’s wrong",
    ],
  ],
  [
    "Is your website bringing you customers?",
    [
      "Yes, regularly",
      "Occasionally",
      "I get visitors but very few enquiries",
      "My website is outdated",
      "I don’t have a website",
      "I’m not sure",
    ],
  ],
  [
    "Where does your business appear on Google Maps?",
    [
      "Usually in the top 3",
      "Below my competitors",
      "Rarely visible",
      "I don’t have a Google Business Profile",
      "I haven’t checked",
    ],
  ],
  [
    "How much do you currently spend on marketing each month?",
    [
      "Nothing currently",
      "Less than 500",
      "500–1,000",
      "1,000–3,000",
      "3,000–5,000",
      "More than 5,000",
    ],
  ],
  [
    "How quickly do you respond to new enquiries?",
    [
      "Within 5 minutes",
      "Within 30 minutes",
      "Within an hour",
      "Within a few hours",
      "The next day",
      "Whenever I have time",
    ],
  ],
  [
    "How many additional jobs would you like every month?",
    [
      "1–5 additional jobs",
      "6–10 additional jobs",
      "11–20 additional jobs",
      "More than 20 jobs",
      "I’m not sure yet",
    ],
  ],
] as const;
export const currencies = ["USD", "GBP", "AUD"] as const;
export const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;
const line = z
  .string()
  .trim()
  .max(120)
  .regex(/^[^\r\n<>]*$/);
const name = line.min(1).regex(/\p{L}/u, "Please enter a name.");
export const contactSchema = z
  .object({
    firstName: name,
    businessName: line.min(1),
    email: z.string().trim().max(254).email(),
    country: name.min(2),
    city: name.or(z.literal("")),
    phone: z
      .string()
      .trim()
      .max(30)
      .refine(
        (v) => !v || (/^\+[1-9][\d ()-]+$/.test(v) && /^\d{7,15}$/.test(v.replace(/\D/g, ""))),
        "Include the country code, e.g. +1 555 123 4567."
      ),
    website: z
      .string()
      .trim()
      .max(500)
      .refine((v) => {
        if (!v) return true;
        try {
          const u = new URL(v);
          return (
            /^https?:$/.test(u.protocol) && u.hostname.includes(".") && !u.username && !u.password
          );
        } catch {
          return false;
        }
      }, "Enter a full address starting with https://"),
    marketingConsent: z.boolean(),
    fax: z.literal(""),
  })
  .strict();

export const submissionSchema = z
  .object({
    contact: contactSchema,
    submissionId: z.uuid(),
    answers: z
      .array(z.number().int().nonnegative())
      .length(7)
      .refine((a) => a.every((n, i) => n < (questions[i]?.[1].length ?? 0))),
    currency: z.enum(currencies),
    attribution: z.partialRecord(z.enum(utmKeys), line),
  })
  .strict();

export type Submission = z.infer<typeof submissionSchema>;
export const areas = ["Website effectiveness", "Google visibility", "Lead response"];
export const maxima = [40, 35, 25];
const jobs = [
  "a water heater repair",
  "an AC tune-up",
  "a roof inspection",
  "a panel upgrade",
  "a flooring installation",
  "a garden redesign",
  "a recurring clean",
  "an exterior repaint",
  "a pest inspection",
  "a kitchen remodel",
  "your priority service",
];
export function assess(a: number[], currency: string) {
  const [industry, challenge, website, maps, budget, response, goal] = a;
  const points = [
    [40, 25, 12, 10, 0, null][website],
    [35, 20, 8, 0, null][maps],
    [25, 22, 18, 12, 5, 3][response],
  ];
  const coverage = points.reduce<number>((sum, v, i) => sum + (v === null ? 0 : maxima[i]), 0);
  const earned = points.reduce<number>((sum, v) => sum + (v ?? 0), 0);
  const score = Math.round((100 * earned) / coverage);
  const rating =
    score < 40
      ? "Major improvement opportunities"
      : score < 60
        ? "Important gaps to address"
        : score < 80
          ? "Good foundation"
          : "Strong foundation";
  const job = jobs[industry];
  const ideas = {
    build: [
      "Website development",
      "Give customers a place to request a quote",
      [
        "Build a mobile page showing where you work and how to request " + job + ".",
        "Put a tap-to-call button beside your opening hours. Test it on your own phone.",
        "Give each profitable service its own page with real project photos and a quote form.",
      ],
    ],
    convert: [
      "Conversion optimisation",
      "Turn more website visits into enquiries",
      [
        "Lead with your service area and one clear offer for " + job + ".",
        "Try requesting a quote on your phone. Remove fields you don’t need to call back.",
        "Place a genuine customer review or a recent project photo beside the request button.",
      ],
    ],
    maps: [
      "Local SEO",
      "Make your business easier to find on Google Maps",
      [
        maps === 3
          ? "Create a Google Business Profile if eligible. Add accurate services, hours and contact details."
          : "Check your Google Business Profile category, opening hours and service areas for accuracy.",
        "Show local examples on a page for customers who need " + job + ".",
        "After each completed job, ask for an honest review and share your review link.",
      ],
    ],
    fast: [
      "Lead follow-up automation",
      "Respond before a customer calls someone else",
      [
        "Assign someone to return missed calls and set a realistic callback window.",
        "Send an immediate internal alert when a customer asks about " + job + ".",
        "Schedule a reminder to follow up on open quotes and record the outcome.",
      ],
    ],
    audit: [
      "Advertising and tracking audit",
      "Find which campaigns bring suitable jobs",
      [
        "Test a call and a quote request. Check each appears only once in your conversion report.",
        "Review leads for " +
          job +
          " by campaign. Flag wrong locations and requests you cannot serve.",
        "Divide campaign spend by booked customers for the same period. Track this in " +
          currency +
          " before increasing spend.",
      ],
    ],
    social: [
      "Meta Ads",
      "Show nearby customers what your work looks like",
      [
        "Choose a recent project and get permission to share before and after photos.",
        "Test a local Facebook or Instagram offer for " + job + " with a clear quote button.",
        "Compare booked work from each ad before increasing the budget.",
      ],
    ],
    search: [
      "Google Ads",
      "Reach people already looking for your service",
      [
        "Choose one town and search terms that signal a customer needs " + job + ".",
        "Send clicks to a matching service page with a visible phone number.",
        "Review search terms and exclude irrelevant requests before expanding.",
      ],
    ],
    check: [
      "Marketing review",
      "Measure the gaps in your customer journey",
      [
        website === 5
          ? "Check last month’s calls and forms for customers who found you through your website."
          : "Follow the journey from your homepage to requesting " + job + ".",
        maps === 4
          ? "Check Maps from a few places you serve and note where your profile appears."
          : "Check your opening hours and services on your Google listing.",
        "Log the source and outcome of every new enquiry for two weeks, then repeat this check.",
      ],
    ],
    quality: [
      "Lead qualification",
      "Help the right customers choose your business",
      [
        "Explain who you serve and what is included in " + job + ".",
        "Ask for location and job type before preparing a quote.",
        "Review the last ten requests and focus on the channels that brought suitable work.",
      ],
    ],
  } as const;
  type Key = keyof typeof ideas;
  const gaps: [Key, number][] = [
    [
      website === 4 ? "build" : "convert",
      website === 4 ? 110 : website === 5 ? 0 : 40 - (points[0] ?? 0) + (challenge === 2 ? 10 : 0),
    ],
    ["maps", maps === 4 ? 0 : 35 - (points[1] ?? 0) + (challenge === 3 ? 10 : 0)],
    ["fast", 25 - (points[2] ?? 0) + (challenge === 5 ? 7 : 0)],
    ["audit", challenge === 4 && budget > 0 ? 32 : 0],
    ["quality", challenge === 1 ? 19 : 0],
  ];
  const [gap, weight] = gaps.sort((x, y) => y[1] - x[1])[0];
  const acquisition: Key =
    budget < 2 ? "maps" : [4, 5, 6, 7, 9].includes(industry) ? "social" : "search";
  const key: Key =
    weight >= 10
      ? gap
      : coverage < 100
        ? "check"
        : challenge === 2
          ? "convert"
          : challenge === 3
            ? "maps"
            : challenge === 5
              ? "fast"
              : challenge === 7
                ? "check"
                : acquisition;
  const [service, opportunity, actions] = ideas[key];
  const recommendations = [...actions] as string[];
  recommendations[2] +=
    " " +
    (goal === 4
      ? "Use your current monthly bookings as a baseline before choosing a target."
      : "Review progress toward " + questions[6][1][goal].toLowerCase() + " each month.");
  const tags: string[] = ["Growth Assessment Completed"];
  const tag = {
    build: "Website Development",
    convert: "Website Development",
    maps: "Local SEO",
    fast: "Marketing Automation",
    audit: "Advertising Audit",
    social: "Facebook Ads",
    search: "Google Ads",
    check: "",
    quality: "",
  }[key];
  if (tag) tags.push(tag);
  return { score, coverage, earned, points, rating, service, opportunity, recommendations, tags };
}

export function payload(s: Submission) {
  const { submissionId, contact, currency, attribution, answers } = s;
  const [
    industry,
    biggestChallenge,
    websiteStatus,
    googleVisibility,
    marketingBudget,
    leadResponseTime,
    monthlyJobGoal,
  ] = answers.map((v, i) => questions[i][1][v]);
  const plan = assess(answers, currency);
  const submittedAt = new Date().toISOString();
  if (/^(instagram|ig|instagram\.com)$/i.test(attribution.utm_source ?? ""))
    plan.tags.push("Instagram Lead");
  return {
    submissionId,
    firstName: contact.firstName,
    businessName: contact.businessName,
    email: contact.email,
    phone: contact.phone,
    website: contact.website,
    city: contact.city,
    country: contact.country,
    industry,
    biggestChallenge,
    websiteStatus,
    googleVisibility,
    marketingBudget,
    currency,
    leadResponseTime,
    monthlyJobGoal,
    marketingReadinessScore: plan.score,
    scoreCoverage: plan.coverage,
    recommendedService: plan.service,
    primaryGrowthOpportunity: plan.opportunity,
    recommendations: plan.recommendations,
    marketingConsent: contact.marketingConsent,
    consentTimestamp: contact.marketingConsent ? submittedAt : null,
    ...attribution,
    landingPage: "https://getleadlocal.com/grow",
    submittedAt,
    tags: plan.tags,
  };
}
