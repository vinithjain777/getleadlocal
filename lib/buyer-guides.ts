import type { BlogPost } from "./blog-posts";
const byline = { author: "GetLeadLocal", date: "Dec 28, 2026", readTime: "2 min read" };
const thumb = {
  label: "Thumbtack for professionals",
  href: "https://www.thumbtack.com/pro/jobs",
  checked: byline.date,
};
const angi = {
  label: "Angi Pro Terms, payment options",
  href: "https://legal.angi.com/",
  checked: byline.date,
};
const bark = {
  label: "Bark credits and lead costs",
  href: "https://help.bark.com/hc/en-us/articles/13346288068892-What-is-a-credit-and-how-much-does-it-cost",
  checked: byline.date,
};
const home = {
  label: "HomeAdvisor professional network",
  href: "https://pro.homeadvisor.com/contact-us/",
  checked: byline.date,
};
const pricing = {
  label: "Compare GetLeadLocal plans",
  href: "/pricing",
  description: "Check monthly fees, what each plan covers and which costs are separate.",
};
const ads = {
  label: "Get enquiries through Google Ads",
  href: "/services/google-ads",
  description: "Explore a campaign for one job type in the towns you serve.",
};
const marketing = {
  label: "Contractor marketing services",
  href: "/contractor-marketing-services",
  description: "See how GetLeadLocal plans campaigns around crew capacity.",
};
const meta = {
  label: "Discuss Facebook advertising",
  href: "/services/meta-ads",
  description: "Plan a local offer for your next available dates.",
};
const trades = {
  label: "SEO for tradesmen",
  href: "/seo-for-tradesmen",
  description: "Help homeowners find your trade through local searches.",
};
export const BUYER_GUIDES: BlogPost[] = [
  {
    ...byline,
    id: 36,
    slug: "best-lead-generation-companies-for-contractors",
    title: "Best Lead Generation Companies for Contractors by Job Type",
    category: "Lead Generation",
    description:
      "Compare Thumbtack, Angi Leads, Bark and GetLeadLocal by how you pay, which jobs you want and who follows up. Includes a sample contractor shortlist.",
    intro:
      "?Best lead generation companies for contractors? means something different to each crew. A handyman with an opening tomorrow needs nearby repair requests. A roofer bidding a warehouse replacement needs an introduction to a facility manager. GetLeadLocal sells marketing services, so we’ve included our own fees and the situations where another option may suit you better.",
    comparison: [
      {
        option: "Thumbtack",
        fit: "You want homeowners to choose your profile and contact you.",
        check: "Check the lead price for your area and the weekly spend you can support.",
      },
      {
        option: "Angi Leads",
        fit: "You want to evaluate requests for specific home projects.",
        check:
          "Get the payment arrangement in writing. The pro terms describe several ways to pay.",
      },
      {
        option: "Bark",
        fit: "You want to choose which requests to spend credits on.",
        check: "Convert the displayed credits to dollars before deciding.",
      },
      {
        option: "GetLeadLocal",
        fit: "You want ads or local search to send enquiries to your business.",
        check: "Budget for management and any ad spend. We don’t sell a guaranteed number of jobs.",
      },
    ],
    sections: [
      {
        heading: "Shortlist by the way you sell",
        paragraphs: [
          "For a one-visit repair, ask how quickly a request reaches the person booking the van. For a remodel, ask whether you can see enough detail to decide if a design meeting makes sense. If you bid commercial work, ask for an example of a request from a facility manager in your territory before paying for residential coverage.",
        ],
      },
      {
        heading: "Send each provider the same brief",
        paragraphs: [
          "Try this wording when you call. “We install replacement windows within 20 miles of our showroom. We have room for six estimates next month. We don’t repair single panes. What would we pay if someone asks for a glass repair?” The answer tells you more than a national average price.",
        ],
      },
      {
        heading: "Compare a full group of requests",
        paragraphs: [
          "Suppose a contractor spends $720 on 24 contacts and completes three installations. That’s $240 per job. A second source costs $900 and produces five completed installations at $180 each. Check that the two groups had similar project margins and enough time to close before choosing.",
        ],
      },
      {
        heading: "When to hold off",
        paragraphs: [
          "If you cannot tell which calls became jobs, start with a simple call log. Record source, work requested, estimate date and outcome. A new contract can wait until you know which part of the process needs help.",
        ],
      },
    ],
    sources: [thumb, angi, bark],
    conclusion:
      "Bring your trade, service area and a recent lead invoice. We can compare your current cost per job with a direct campaign proposal.",
    callLabel: "Compare my lead sources",
    relatedLinks: [pricing, ads],
  },
  {
    ...byline,
    id: 37,
    slug: "is-thumbtack-worth-it",
    title: "Is Thumbtack Worth It for a Small Contractor?",
    category: "Lead Generation",
    description:
      "Use a break-even calculation, a sample job log and a simple stop rule to decide whether Thumbtack leads fit your business.",
    intro:
      "Is Thumbtack worth it if you only have two openings each week? It can be if the work you win covers the cost of all the contacts you pay for, including the ones that never reply. Your own invoices and job records give you the clearest answer.",
    sections: [
      {
        heading: "What do you pay for?",
        paragraphs: [
          "Thumbtack describes a model where a customer can review your profile and contact you. Lead prices depend on factors including the size of the job and your location. Check the actual prices and weekly spending settings in your account before accepting more work.",
        ],
      },
      {
        heading: "Find your maximum spend per contact",
        paragraphs: [
          "Suppose a repair leaves $180 after labor, materials and travel. You want to retain $120 for overhead and profit. That leaves $60 to acquire one job. If one in four paid contacts becomes a completed job, your maximum average cost per contact is $15. These are sample business numbers, not Thumbtack rates.",
        ],
      },
      {
        heading: "Review a week of real requests",
        paragraphs: [
          "Use one row for each charged contact. Include contacts you could not reach. Only deduct credits actually issued. Flag open estimates for a second review after the customer decides.",
        ],
        list: [
          "Eight contacts at an illustrative $18 each cost $144.",
          "Two completed repairs cost $72 each to acquire, above the $60 target.",
          "If a third repair closes, acquisition cost falls to $48 per job.",
        ],
      },
      {
        heading: "Keep, adjust or pause",
        paragraphs: [
          "Keep the service types that meet your target over several comparable periods. If most rejected jobs fall outside your travel radius, review your preferences first. If suitable contacts repeatedly go unanswered while you’re on site, solve the callback problem before expanding.",
        ],
      },
    ],
    sources: [thumb],
    conclusion:
      "Bring the cost, job type and outcome of your last few requests. We’ll help identify whether to adjust coverage, improve follow-up or try a second source.",
    callLabel: "Review my cost per job",
    relatedLinks: [pricing, ads],
  },
  {
    ...byline,
    id: 38,
    slug: "angi-vs-thumbtack",
    title: "Angi vs Thumbtack for Contractors Comparing Lead Costs",
    category: "Lead Generation",
    description:
      "Compare Angi and Thumbtack payment models, check a HomeAdvisor offer and calculate which channel earns a place in your marketing budget.",
    intro:
      "Angi vs Thumbtack comes down to when you incur a charge and how often a paid introduction turns into work you want. Compare a written Angi offer with the prices shown for your Thumbtack profile in the same towns and trade.",
    comparison: [
      {
        option: "Angi",
        fit: "Pro terms list subscription, individual lead and bundled arrangements.",
        check: "Ask which terms apply to you and what happens if you reduce coverage.",
      },
      {
        option: "Thumbtack",
        fit: "Customers can review your work and contact your business through a profile.",
        check: "Check job preferences, local contact prices and weekly spend.",
      },
    ],
    sections: [
      {
        heading: "Thumbtack vs HomeAdvisor",
        paragraphs: [
          "HomeAdvisor’s professional site directs contractors to the Angi Leads network. If a salesperson or invoice uses the HomeAdvisor name, ask which agreement and account the offer belongs to. Before comparing it as another source, check whether the same requests already appear in your Angi records.",
        ],
      },
      {
        heading: "Compare the same type of job",
        paragraphs: [
          "Imagine a flooring company that only installs material it supplies. A labor-only request may be genuine and still have no value to that company. Ask each provider what the homeowner sees before making contact and whether the installer can make that restriction visible.",
        ],
      },
      {
        heading: "Put the invoices side by side",
        paragraphs: [
          "For illustration, a fixed arrangement costs $600 for the month and leads to four completed jobs. A contact-based arrangement costs $480 and produces three. The fixed option costs $150 per job versus $160. If the first group includes a cancellation, its cost increases to $200 per completed job.",
        ],
      },
      {
        heading: "Check the quiet month",
        paragraphs: [
          "Ask both providers how to reduce demand when crews are fully booked. Get the effective date of any change, remaining charges and notice requirements in writing. Recheck the comparison for a month when you can take half as many jobs.",
        ],
      },
    ],
    sources: [angi, thumb, home],
    conclusion:
      "We can review your channel totals and quote an alternative campaign that directs estimate requests to your office.",
    callLabel: "Compare my contractor marketing options",
    relatedLinks: [pricing, ads],
  },
  {
    ...byline,
    id: 39,
    slug: "thumbtack-alternatives",
    title: "Thumbtack Alternatives for Local Service Businesses",
    category: "Lead Generation",
    description:
      "Compare Thumbtack competitors and direct campaigns for repairs, estimates and recurring work. Choose a second source based on your last ten enquiries.",
    intro:
      "Thumbtack alternatives are easiest to compare once you know why you want to switch. A cleaner looking for recurring accounts needs a different replacement from an electrician who misses calls while working.",
    comparison: [
      {
        option: "Angi Leads",
        fit: "Consider it for residential projects where you can define a precise service area.",
        check: "Request written costs for your trade and a sample enquiry.",
      },
      {
        option: "Bark",
        fit: "Consider it when reviewing individual requests suits your schedule.",
        check: "Check the credit cost before responding.",
      },
      {
        option: "Your own search campaign",
        fit: "Consider it when you want to explain minimums before a customer calls.",
        check: "Allow for ad spend, a service page and time to answer.",
      },
    ],
    sections: [
      {
        heading: "Which Thumbtack competitors fix your problem?",
        paragraphs: [
          "Label your last ten paid contacts as suitable, wrong service, too far away or never reached. If most were suitable but unanswered, another inbox adds work. If most wanted services you never offer, inspect how each alternative lets you describe the work before contact.",
        ],
      },
      {
        heading: "Try one repeatable offer",
        paragraphs: [
          "A cleaning crew could reserve two Tuesday slots for recurring clients in one neighborhood. State whether the first visit costs extra. Give the same brief to each source so an end-of-tenancy cleanup does not get counted as a recurring win.",
        ],
      },
      {
        heading: "Measure the second visit",
        paragraphs: [
          "Imagine $300 buys three first cleans but only one client books again. The cost per repeat customer is $300. Another source that costs $420 and retains three clients costs $140 per repeat customer. Check travel and direct costs before adding more stops.",
        ],
      },
      {
        heading: "Keep a fallback during the change",
        paragraphs: [
          "Run the new offer in a small area you can cover. Keep a record of outstanding estimates from the original source so a returning customer does not get counted as a new acquisition.",
        ],
      },
    ],
    sources: [thumb, angi, bark],
    conclusion:
      "Tell us which requests you’d like to stop receiving. We can help scope a service page and campaign around the ones you want to keep.",
    callLabel: "Plan my second lead source",
    relatedLinks: [pricing, ads],
  },
  {
    ...byline,
    id: 40,
    slug: "angi-alternatives",
    title: "Angi Alternatives for Contractors Who Want Direct Enquiries",
    category: "Lead Generation",
    description:
      "Compare Angi competitors and HomeAdvisor alternatives, check contract overlap and plan a gradual switch to direct calls or estimate requests.",
    intro:
      "Angi alternatives can help you fill a specific gap, such as homeowners looking for full roof replacements instead of patch repairs. Start by separating the jobs you want from the leads you already pay for.",
    comparison: [
      {
        option: "Thumbtack",
        fit: "A customer can compare your profile and reach out.",
        check: "Make your service minimum clear and check local prices.",
      },
      {
        option: "Bark",
        fit: "You can evaluate requests before spending credits.",
        check: "Set a maximum cost for pursuing each type of project.",
      },
      {
        option: "Local search and referrals",
        fit: "A customer contacts your own office.",
        check: "Decide who will update project examples and follow up on estimates.",
      },
    ],
    sections: [
      {
        heading: "HomeAdvisor alternatives and account overlap",
        paragraphs: [
          "HomeAdvisor’s pro contact page identifies the Angi Leads network. Check your account number, billing entity and existing coverage before treating a HomeAdvisor offer as a separate channel. Match requests by property and date so one household does not appear twice.",
        ],
      },
      {
        heading: "When Angi competitors are worth testing",
        paragraphs: [
          "If the problem is a lack of suitable project descriptions, ask to see a sample enquiry from each provider. A roofer may need roof type, approximate size and timing. A painter may only need room count and location to schedule a first call.",
        ],
      },
      {
        heading: "Build a direct route for one project",
        paragraphs: [
          "For a replacement roof, publish an example with the original problem, material choice and finished work. Invite a homeowner to request an inspection. Ask whether they want a repair or replacement, then route the request to the correct estimator.",
        ],
      },
      {
        heading: "Avoid a surprise month of double spending",
        paragraphs: [
          "List your next renewal, confirmed end date and any remaining charges. Suppose you still owe $400 next month and your total limit is $1,000. Only $600 remains for a new test, including any setup fee. Delay the switch if that amount cannot fund a fair test.",
        ],
      },
    ],
    sources: [angi, home, thumb, bark],
    conclusion:
      "We can map the changeover against your remaining commitments and estimate what a direct campaign would cost.",
    callLabel: "Plan my transition from paid leads",
    relatedLinks: [pricing, ads],
  },
  {
    ...byline,
    id: 41,
    slug: "lead-generation-pricing",
    title: "Lead Generation Pricing for Local Businesses",
    category: "Lead Generation",
    description:
      "See what lead generation costs with pay-per-lead, appointment and managed campaign models. Compare real GetLeadLocal plans and sample job costs.",
    intro:
      "Lead generation pricing can look inexpensive until you include missed appointments, advertising spend and management fees. Compare offers by the total cost of a completed job and the amount that job leaves after labor, materials and travel.",
    comparison: [
      {
        option: "Pay per lead",
        fit: "You pay for contacts under the provider’s definition.",
        check: "Which duplicates, wrong numbers or out-of-area requests qualify for credit?",
      },
      {
        option: "Pay per appointment",
        fit: "The bill depends on the agreed booking event.",
        check: "Does a reschedule count twice? Who pays for a no-show?",
      },
      {
        option: "Managed marketing",
        fit: "You pay for agreed work on campaigns or search visibility.",
        check: "Which fees, ad spend and setup costs are separate?",
      },
    ],
    sections: [
      {
        heading: "What GetLeadLocal charges",
        paragraphs: [
          "Our Starter plan is $297 USD per month for a website and enquiry capture. Growth at $597 per month adds ongoing local SEO and follow-up. Scale at $997 per month adds management for one advertising platform. Media spend is separate. Check the current pricing page and request a written scope for setup and usage costs.",
        ],
      },
      {
        heading: "Compare two sample invoices",
        paragraphs: [
          "Imagine 20 contacts cost $40 each. If four become completed jobs, the $800 invoice works out to $200 per job. For comparison, Scale plus an illustrative $803 in media spend totals $1,800 before any setup, usage or tax. At nine completed jobs that also works out to $200 each. Nine jobs is a break-even comparison between these examples, not a forecast.",
        ],
      },
      {
        heading: "Set a limit using your margin",
        paragraphs: [
          "If each job contributes $350 before marketing and you need $200 left for overhead and profit, you can spend up to $150 to win one. Both examples above miss that target. Look at job mix, conversion and wasted spend before increasing your budget.",
        ],
      },
      {
        heading: "Ask for a full first-month total",
        paragraphs: [
          "Give every bidder the same territory and service. Request a breakdown you can reconcile with your bill.",
        ],
        list: [
          "One-time setup, writing and website work",
          "Monthly management and minimum commitment",
          "Advertising budget and messaging or tracking charges",
          "Rules for refunds, cancellations and account handover",
        ],
      },
    ],
    conclusion:
      "Bring your average job contribution and the number of jobs you can take. We can price a plan against those limits.",
    callLabel: "Request an itemized marketing proposal",
    relatedLinks: [pricing, ads],
  },
  {
    ...byline,
    id: 42,
    slug: "best-marketing-agency-for-contractors",
    title: "Best Marketing Agency for Contractors by Business Need",
    category: "Lead Generation",
    description:
      "Interview contractor marketing agencies with a sample brief and a scoring checklist. Check the work, reporting, fees and handover before signing.",
    intro:
      "?Best marketing agency for contractors? is a claim you can test. Ask which jobs the agency would pursue for your crew and how you would know the work paid off. We’re an agency too. Use the same interview questions with GetLeadLocal and every other bidder.",
    comparison: [
      {
        option: "Your phone rarely rings",
        fit: "Ask for a review of one service in one town.",
        check: "Expect a specific search or advertising plan and a way to measure calls.",
      },
      {
        option: "The wrong jobs come in",
        fit: "Ask the bidder to rewrite your offer.",
        check: "Look for a clear service minimum, location and project type.",
      },
      {
        option: "Estimates rarely close",
        fit: "Ask for a review of the handoff to sales.",
        check: "Check whether the proposed work addresses missed callbacks or stale quotes.",
      },
    ],
    sections: [
      {
        heading: "Give every agency a real constraint",
        paragraphs: [
          "Try this brief. “Our HVAC team can take six more replacement estimates a month. Our repair schedule is full. We answer weekdays until five and cover three towns. What would you change first?” A useful answer should explain how the agency would separate replacement requests from repairs.",
        ],
      },
      {
        heading: "Ask to see the report you will get",
        paragraphs: [
          "A sample report can use fictional numbers. Ask the bidder to trace one enquiry from the first click to a completed installation. Ask who marks a cancellation and how that changes the reported cost per job.",
        ],
      },
      {
        heading: "Score the proposals together",
        paragraphs: [
          "Give one point for each item the agency can demonstrate. Leave vague promises blank. An unresolved question about ownership deserves a written answer before you sign.",
        ],
        list: [
          "A sample offer for your crew and territory",
          "A named person responsible for testing enquiries",
          "A clear monthly total including separate expenses",
          "Reporting tied to completed work",
          "An explanation of account access and handover",
        ],
      },
      {
        heading: "When a smaller project makes sense",
        paragraphs: [
          "If a thriving referral business is losing enquiries to a broken mobile form, request a repair quote first. Ask for ongoing management only when you can identify recurring work worth paying for.",
        ],
      },
    ],
    conclusion:
      "Send us the brief you are using to compare agencies. We’ll explain what we would tackle first, what it costs and what your office would own.",
    callLabel: "Discuss my contractor brief",
    relatedLinks: [pricing, marketing],
  },
  {
    ...byline,
    id: 43,
    slug: "bark-alternatives",
    title: "Bark Alternatives for Small Service Businesses",
    category: "Lead Generation",
    description:
      "Compare Bark credits with Thumbtack, local partnerships and direct advertising. Work out the cost of reaching a suitable customer before switching.",
    intro:
      "Bark alternatives are worth exploring when you spend more time sorting requests than quoting work. First convert your credit purchases into the cost of a real conversation, then compare another source for the same service.",
    comparison: [
      {
        option: "Thumbtack",
        fit: "Customers can contact you after viewing your profile.",
        check:
          "Compare the price of a contact with what you currently spend to start a conversation.",
      },
      {
        option: "Local referral partners",
        fit: "An adjacent business introduces you to a customer.",
        check: "Agree which work fits and how the customer will request an introduction.",
      },
      {
        option: "A dedicated booking page",
        fit: "Customers request your service directly.",
        check: "Include the cost of attracting visitors and answering them.",
      },
    ],
    sections: [
      {
        heading: "Put a dollar value on your credits",
        paragraphs: [
          "Bark shows a credit cost before you commit. Use the amount actually paid for your pack. In a hypothetical $120 purchase for 60 credits, each credit costs $2. A request using six credits would consume $12. Your own pack and lead prices can differ.",
        ],
      },
      {
        heading: "Count the replies that fit",
        paragraphs: [
          "Suppose you use all 60 credits on ten requests. Four customers reply, two are within your service area and one books. You spent $30 per reply, $60 per suitable conversation and $120 per booking. Keep unused credits separate from the cost of the requests already pursued.",
        ],
      },
      {
        heading: "Try a referral route for recurring work",
        paragraphs: [
          "A window cleaner could ask a local property manager to share a maintenance booking page with interested owners. Include property type, access requirements and the next route date. Track which introductions become recurring visits.",
        ],
      },
      {
        heading: "Decide what to replace",
        paragraphs: [
          "If one category of request works well, keep it in the comparison. Test a different route for the category where you rarely reach the customer. Check your credit balance and any automatic purchase settings before moving budget.",
        ],
      },
    ],
    sources: [bark, thumb],
    conclusion:
      "We can help compare your cost per suitable conversation with a direct booking page for your best service.",
    callLabel: "Review my customer acquisition costs",
    relatedLinks: [pricing, ads],
  },
  {
    ...byline,
    id: 44,
    slug: "facebook-ads-for-gas-engineers",
    title: "Facebook Ads for Gas Engineers Who Want Local Bookings",
    category: "Heating Marketing",
    description:
      "Plan a boiler service campaign with a sample local advert, postcode checks and an example cost per completed visit for a UK heating business.",
    intro:
      "Facebook ads for gas engineers can help fill planned boiler service slots in a specific postcode area. If you need visits for next Thursday, give homeowners a reason to enquire about that day and tell them who will confirm the appointment.",
    comparison: [
      {
        option: "Annual servicing",
        fit: "Offer a planned visit on a local route.",
        check: "Ask for postcode and preferred day.",
      },
      {
        option: "Boiler replacement",
        fit: "Invite a request for a survey.",
        check: "Ask about property type and the intended timescale.",
      },
      {
        option: "Landlord enquiries",
        fit: "Offer a call to arrange access.",
        check: "Ask how many properties need a visit and who coordinates access.",
      },
    ],
    sections: [
      {
        heading: "A sample advert for a quiet Thursday",
        paragraphs: [
          "“Due a boiler service in North Leeds? We have two Thursday appointments available in LS6 and LS16. Send your postcode and preferred time. Our office will call to confirm the price and appointment.” Replace the example postcodes and dates with your own. Take the advert down when the slots fill.",
        ],
      },
      {
        heading: "Use a short booking request",
        paragraphs: [
          "Ask for a name, contact number, postcode and the service required. Put an accurate description of the visit and any call-out charge before the form. A confirmation should make clear that the office still needs to agree a time.",
        ],
      },
      {
        heading: "What happens if the route fills?",
        paragraphs: [
          "Give one dispatcher responsibility for updating availability. If a homeowner requests an unavailable time, offer the next route date and confirm whether they want a call. Keep replacement surveys separate so the engineer has enough time for each appointment.",
        ],
      },
      {
        heading: "Check the cost per visit",
        paragraphs: [
          "For example, £120 in advertising and £60 in allocated campaign work totals £180. With twelve requests, six confirmed visits and five completed services, each completed visit costs £36 to acquire. Compare that with the amount left after travel, labour and parts before running the offer again.",
        ],
      },
    ],
    conclusion:
      "Bring your service postcodes, open dates and booking process. We can outline a campaign for the jobs your heating business wants to take.",
    callLabel: "Discuss my heating campaign",
    relatedLinks: [meta, trades],
  },
];
