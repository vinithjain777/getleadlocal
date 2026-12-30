import type { MarketingGuide } from "../marketing-guides";

// Package and management spelling variants share the same buying decision.
const articles: Omit<MarketingGuide, "category" | "published" | "contactCta">[] = [
  {
    slug: "free-websites-for-small-business",
    keywords: ["free websites for small business"],
    title: "Free Websites for Small Business Owners Getting Started",
    description:
      "Compare a free hosted site with a paid build. Test the address, contact options, ownership, and upgrade path before printing your website on a van.",
    intro:
      "Free websites for small business owners can be enough if all your customers need are your hours, area, and phone number. If you also need customers to send job details or book a visit, we can price that work separately so you can decide whether a custom build is worth it.",
    sections: [
      {
        heading: "Try the smallest useful site",
        paragraphs: [
          "WordPress.com offers a free hosted starting point. Build one page with a real job photo, the services you take on, the towns you cover, and a tap-to-call number. Open the public address on a phone without signing in. Ask someone unfamiliar with the business to find your number and explain which jobs you accept.",
        ],
      },
      {
        heading: "Price the first feature you will outgrow",
        paragraphs: [
          "Check what it takes to use your own domain, remove platform branding, receive form submissions, and move your content later. If a booking calendar is essential, test it on the exact plan you intend to keep. Buy a permanent domain in an account your business controls before committing that address to signage.",
        ],
      },
    ],
    example: {
      title: "A handyman with a full referral book",
      text: "A handyman can send referred customers to one page explaining his repair work and service radius. If customers start asking to send photos for estimates, the next spending decision is whether a form with attachments saves enough phone time to justify the upgrade.",
    },
    checklist: [
      "Open the published mobile page.",
      "Make one test enquiry.",
      "Record the cost of adding your own domain and required features.",
    ],
    measurement:
      "Ask callers how they found the number. Keep a list of questions the page failed to answer before investing in extra pages.",
    faqs: [
      {
        question: "Does GetLeadLocal offer free custom websites?",
        answer:
          "Our custom builds are quoted projects. If a free hosted site meets your needs, the steps above will help you launch it yourself. You can request a quote when you need help with a redesign, booking, or follow-up.",
      },
    ],
    related: ["/website-platforms-for-small-business", "/website-packages-for-small-business"],
    sources: [{ label: "WordPress.com free website plan", href: "https://wordpress.com/free/" }],
  },
  {
    slug: "website-packages-for-small-business",
    keywords: ["website packages for small business", "website package for small business", "monthly web design packages"],
    title: "Website Packages for Small Business Owners Comparing Quotes",
    description:
      "Compare website proposals line by line, from copy and domain ownership to booking integrations, handover, and ongoing charges.",
    intro:
      "Website packages for small business owners can involve a build fee, monthly payments or both. Monthly web design packages should spell out what you own at the end of the agreement. With GetLeadLocal you can scope the pages, writing, booking, and follow-up in one proposal. Use the questions below to compare it with another offer.",
    sections: [
      {
        heading: "Separate launch work from running costs",
        paragraphs: [
          "Ask for an itemised price for discovery, design, copy, development, redirects, testing, and handover. Then list the recurring amounts for hosting, licences, maintenance, SMS usage, and future edits. Multiply monthly costs by twelve and add the build fee to compare the first year on equal terms.",
        ],
      },
      {
        heading: "Put acceptance criteria in the proposal",
        paragraphs: [
          "For a booking site, specify whether a request reserves a slot or asks someone to call back. Name the inbox or calendar that receives it. For a redesign, attach the list of URLs that must survive launch. Agree who supplies photos, who approves the copy, and who can export the site and contact records.",
        ],
      },
      {
        heading: "Compare monthly web design packages at the exit date",
        paragraphs: [
          "Suppose a subscription includes design at $180 per month for 24 months. That commits you to $4,320. A $2,000 build with $75 monthly care costs $3,800 over the same period. These are examples only. Ask both providers what it would cost to transfer the site, keep the domain and export leads after month twelve.",
        ],
      },
    ],
    example: {
      title: "Two five-page proposals",
      text: "One quote includes writing three service pages and connecting a survey calendar. The other supplies five page layouts and waits for you to provide copy and install booking. Ask both providers to price the same finished workflow before comparing totals.",
    },
    checklist: [
      "List required pages and customer actions.",
      "Separate one-off, recurring, and usage fees.",
      "Agree on ownership, handover, and launch tests.",
    ],
    measurement:
      "Add the staff hours you must supply to each quote. A lower build fee may still consume more of the owner’s week.",
    faqs: [
      {
        question: "Can I launch in stages?",
        answer:
          "Yes. Start with one service and a working enquiry path. Ask for a separate estimate for the next service page or integration so you can budget for it later.",
      },
    ],
    related: [
      "/lead-generation-website-design",
      "/website-and-content-writing-for-small-business",
      "/website-management-services-for-small-businesses",
    ],
  },
  {
    slug: "website-platforms-for-small-business",
    keywords: [
      "website platforms for small business",
      "best place to build a website for small business",
    ],
    title: "Website Platforms for Small Business Owners to Compare",
    description:
      "Choose between a hosted builder, a content management system, and a custom build using a practical booking and editing test.",
    intro:
      "Website platforms for small business owners should fit the way you sell. Tell us who updates your opening hours, where bookings go, and which tools you already pay for. We can use those answers to recommend a build your team can run.",
    sections: [
      {
        heading: "Test an edit, an enquiry, and a handover",
        paragraphs: [
          "Change holiday hours, send a quote request to the right person, and invite a colleague with editing access. Time each task. Ask where submissions go if an email fails and whether customer records can be exported.",
        ],
      },
      {
        heading: "Choose the amount of maintenance you can own",
        paragraphs: [
          "A hosted builder suits a small team that wants the provider to manage the hosting environment. A managed WordPress setup can suit an editor publishing many service pages. A custom build is worth considering when your scheduling or quoting process needs integrations the simpler options cannot handle. Obtain a quote for the exact setup you tested.",
        ],
      },
    ],
    example: {
      title: "A salon with an existing calendar",
      text: "Book an appointment on the trial site, change the time, and check the front-desk calendar. If staff must retype each change, include that work when comparing the platform with one that connects to their existing booking system.",
    },
    checklist: [
      "Give the future editor access to a trial.",
      "Try the booking flow on a phone.",
      "Check domain, data export, backups, and cancellation terms.",
    ],
    measurement:
      "Compare the yearly subscription, integration charges, and staff time needed for the same three routine tasks.",
    faqs: [
      {
        question: "What is the best place to build a website for small business use?",
        answer:
          "A basic information site can begin on a hosted builder. If you rely on a booking system or estimator, first test the platform with that tool and the person who uses it daily.",
      },
    ],
    related: [
      "/free-websites-for-small-business",
      "/wordpress-website-maintenance-service-for-small-business",
    ],
  },
  {
    slug: "website-management-services-for-small-businesses",
    keywords: [
      "website management services for small businesses",
      "website management services for small business",
      "website maintenance services",
    ],
    title: "Website Maintenance Services and Small Business Site Management",
    description:
      "Set a practical care scope for content changes, form delivery, renewals, backups, and urgent fixes. Know what your team still owns.",
    intro:
      "Website maintenance services should make one thing clear. If your quote form stops delivering on Monday morning, who spots it and who fixes it? Use this guide to decide which jobs you want a provider to own and what to include in a care quote.",
    sections: [
      {
        heading: "Choose between ongoing care and a one-time repair",
        paragraphs: [
          "A broken button may need a single repair. A site with seasonal offers, staff changes and booking forms needs someone to check the full journey regularly. Ask us to review your platform and agree which changes are covered. Our Starter plan includes maintenance on the sites we provide. We assess existing sites separately.",
          "Ask for a sample monthly log. Look for the last successful form test, backup date, open faults and who will handle them. A contractor should be able to verify that a test quote request reached the correct dispatcher.",
        ],
      },
      {
        heading: "Write down recurring checks and owners",
        paragraphs: [
          "List the domain registrar, hosting provider, booking account, and destination inbox. Keep renewal notices with the business. Name a person who can approve updates and a backup contact for urgent faults. Agree how quickly someone will acknowledge a report during and outside business hours.",
        ],
      },
      {
        heading: "Define what counts as an edit",
        paragraphs: [
          "Changing opening hours is a different job from rebuilding a booking flow. Give the provider examples of included changes, how you will submit them, and what needs a separate estimate. Ask for a record of each completed change and a test enquiry after changes that touch forms.",
        ],
      },
      {
        heading: "Set priorities before a problem happens",
        paragraphs: [
          "Ask for two response windows in your care agreement. A failed booking form needs an owner, a fallback phone number and a retest. A new project photo can wait for a scheduled edit. Give us your busiest booking hours and the tools your staff use so we can price that coverage separately from routine changes.",
        ],
      },
    ],
    example: {
      title: "When the estimator leaves the business",
      text: "The care owner updates the form destination, submits a test request, and confirms that the new estimator receives and can reply to it. The business owner removes the former employee’s access and records the new contact.",
    },
    checklist: [
      "Name account owners.",
      "Agree on response hours and escalation.",
      "Ask for evidence of form and backup checks.",
    ],
    measurement:
      "Track failed enquiries discovered, time to restore service, and how long routine change requests wait.",
    faqs: [
      {
        question: "Do I need a monthly care plan?",
        answer:
          "If a staff member can handle renewals, updates, backups, and end-to-end form checks, assign those duties internally. Outsource the tasks your team cannot reliably cover.",
      },
    ],
    related: [
      "/wordpress-website-maintenance-service-for-small-business",
      "/conversion-optimization-for-small-business-website",
    ],
  },
  {
    slug: "wordpress-website-maintenance-service-for-small-business",
    keywords: ["wordpress website maintenance service for small business"],
    title: "WordPress Website Maintenance Service for Small Business Owners",
    description:
      "Evaluate a WordPress care proposal with a restore test, plugin inventory, update routine, and checks for lead forms after changes.",
    intro:
      "WordPress website maintenance service for small business owners matters most when an update interrupts bookings. If you depend on your site for enquiries, ask what a provider will back up, test, and restore. Bring your current setup when you ask us about ongoing care.",
    sections: [
      {
        heading: "Verify what can be restored",
        paragraphs: [
          "A WordPress backup needs the database and the relevant site files. Ask where the copies live, who can retrieve them, and how frequently they are taken. Have the provider restore a copy in a test environment and confirm that pages, media, and form settings survive.",
        ],
      },
      {
        heading: "Agree on a release and rollback routine",
        paragraphs: [
          "Keep an inventory of the theme, plugins, licences, and the integrations each one supports. Test updates on a copy where practical. After release, run a quote request from a phone and check its arrival in the destination inbox. Decide how you will preserve enquiries received since the last backup if a rollback becomes necessary.",
        ],
      },
    ],
    example: {
      title: "A booking plugin update",
      text: "A site still displays its calendar after an update, but confirmation emails stop. A test booking catches the fault. The care owner records pending bookings before restoring or repairing the integration.",
    },
    checklist: [
      "Verify file and database backups.",
      "Document the last successful restore test.",
      "Check booking and form delivery after updates.",
    ],
    measurement:
      "Keep the last tested restore date, recovery time, and any failed customer journeys in the care report.",
    faqs: [
      {
        question: "Is hosting the same as maintenance?",
        answer:
          "Read the hosting scope. The host may manage infrastructure while another person owns plugin updates, content changes, and form testing. Assign each job explicitly.",
      },
    ],
    related: [
      "/website-management-services-for-small-businesses",
      "/website-redesign-for-small-business",
    ],
    sources: [
      {
        label: "WordPress documentation on backups",
        href: "https://wordpress.org/documentation/article/wordpress-backups/",
      },
    ],
  },
  {
    slug: "website-and-content-writing-for-small-business",
    keywords: ["website and content writing for small business"],
    title: "Website and Content Writing for Small Business Owners",
    description:
      "See how a flooring estimate becomes a service page, from the interview to a sample headline, quote button and final owner review.",
    intro:
      "Website and content writing for small business owners starts with the questions your customers already ask. Tell us which jobs you take, what customers worry about, and how you quote. We can turn those answers into service pages for you to review.",
    sections: [
      {
        heading: "Interview the person who quotes the work",
        paragraphs: [
          "Ask which jobs they accept, which they decline, what affects the estimate, and what a customer should prepare. Get permission to use a real job photo and check the caption with the person who did the work. Write down the customer’s words for the problem.",
        ],
      },
      {
        heading: "What to do with the answer you get",
        paragraphs: [
          "Imagine asking an installer what customers get wrong about a flooring quote. She says, “Everyone tells me the room size. Almost nobody tells me there’s a piano in it.” That single detail changes the page.",
          "Sample headline — “Get a flooring estimate that accounts for the furniture.” Underneath it, try “Tell us what’s in the room and what flooring is coming up. At the visit we’ll measure the space and confirm which items need a separate mover.” The form can ask about heavy items with an optional text field.",
          "Ask the installer to read that draft aloud. If she never arranges movers, change the line to explain what the customer needs to arrange. Catching that detail before launch can save an awkward conversation on installation day.",
        ],
      },
      {
        heading: "What to request in a writing quote",
        paragraphs: [
          "Ask for one finished service page first. Agree who interviews the estimator, checks the details, selects photos, writes the search title and publishes the page. Ask how many review rounds the price covers. Approve that first page before commissioning the rest.",
        ],
      },
      {
        heading: "Write one complete service page",
        paragraphs: [
          "Open with the job and the area. Explain what happens at the first visit, what the customer receives, and what might change the scope. Finish with a specific next step, such as requesting a roof inspection. Have the owner check service boundaries, hours, and claims before launch.",
        ],
      },
    ],
    example: {
      title: "Give a flooring customer something concrete",
      text: "Replace a generic line about quality with a useful detail the installer confirms, such as “At the survey we measure the rooms, check the subfloor, and ask which furniture needs moving.” The reader now knows what the visit is for.",
    },
    checklist: [
      "Collect three real buying questions.",
      "Verify job details and permission for photos.",
      "Use a call to action that describes the next step.",
    ],
    measurement:
      "Ask the team which repetitive questions disappear and whether new enquiries mention the correct service.",
    faqs: [
      {
        question: "What should I send the writer?",
        answer:
          "Send your service list, a sample estimate with customer details removed, answers to common questions, and approved photos. Mark any services or locations you want excluded.",
      },
    ],
    related: [
      "/seo-checklist-for-local-small-business-websites",
      "/website-packages-for-small-business",
      "/best-website-design-agencies-for-small-businesses",
    ],
  },
  {
    slug: "conversion-optimization-for-small-business-website",
    keywords: ["conversion optimization for small business website"],
    title: "Conversion Optimization for Small Business Website Forms",
    description:
      "Find out where customers abandon quote requests. Test the mobile experience, form delivery, response time, and booked-job rate.",
    intro:
      "Conversion optimization for small business website owners starts with a familiar problem. People visit the site, but the phone stays quiet. We can trace a quote request from your busiest page to your inbox and show you where a customer might give up.",
    sections: [
      {
        heading: "Find the first point that fails",
        paragraphs: [
          "Can a customer tell whether you cover their town before scrolling? Does the main button describe the next step? Try an incomplete form and check that the error explains how to fix it. After submission, make sure the customer sees a confirmation and the team receives the right details.",
        ],
      },
      {
        heading: "Change one thing and count useful outcomes",
        paragraphs: [
          "If callers need a quick callback, ask for the job type, contact details, and area. Collect complex specifications later unless they determine eligibility. Record valid submissions separately from button clicks and distinguish qualified jobs from spam or duplicates.",
        ],
      },
    ],
    example: {
      title: "An optional photo on mobile",
      text: "A roofer’s estimate form requires a roof photo. A homeowner indoors cannot safely provide one. Making the photo optional lets the team call first and request a picture only when appropriate. Check whether more suitable jobs actually reach a survey.",
    },
    checklist: [
      "Complete the mobile journey yourself.",
      "Confirm delivery and reply ownership.",
      "Compare qualified enquiries over similar traffic periods.",
    ],
    measurement:
      "Track completed requests per relevant visit, qualified enquiries per request, and bookings per qualified enquiry. On a low-traffic site, review individual journeys before drawing conclusions from small changes in percentages.",
    faqs: [
      {
        question: "Should I add an AI chat assistant?",
        answer:
          "Consider one when visitors repeatedly need help choosing a service. Give it approved answers and a human handoff, then check whether conversations produce requests your team can actually serve.",
      },
    ],
    related: [
      "/website-redesign-for-small-business",
      "/tools-for-automating-lead-generation-and-nurturing-for-small-businesses",
    ],
  },
  {
    slug: "seo-checklist-for-local-small-business-websites",
    keywords: ["seo checklist for local small business websites"],
    title: "SEO Checklist for Local Small Business Websites Before Launch",
    description:
      "Check local service content, indexability, canonical URLs, sitemap links, and your quote flow before sending Google a new website.",
    intro:
      "SEO checklist for local small business websites — use these checks when you commission a new site or sign off on a redesign. Ask your provider to show that a customer can find the right service, reach it from the homepage, and send a quote request.",
    sections: [
      {
        heading: "Check the published URL",
        paragraphs: [
          "Open the final HTTPS address. Confirm it loads successfully, has a descriptive title and heading, and identifies the intended canonical URL. Check that launch settings allow indexing, that internal links use the final address, and that the sitemap contains the page. Inspect a priority page in Google Search Console.",
        ],
      },
      {
        heading: "Verify local details with the owner",
        paragraphs: [
          "Check the phone, hours, service boundary, and whether customers can visit the premises. Describe real projects with permission. Link related services where a customer would expect them and test the mobile contact action from the page itself.",
        ],
      },
    ],
    example: {
      title: "A plumber who travels to customers",
      text: "A water heater page can explain the towns covered, what details the dispatcher needs, and how to request a visit. A customer should be able to reach that page from the plumbing services list before Google discovers it through a sitemap.",
    },
    checklist: [
      "Check the response, canonical, and indexing settings.",
      "Follow internal links and inspect the sitemap.",
      "Test the phone number and quote form.",
    ],
    measurement:
      "Use Search Console to check indexing and impressions for the intended service. Pair clicks with call and form outcomes to see whether the page brings relevant work.",
    faqs: [
      {
        question: "Does submitting a sitemap guarantee rankings?",
        answer:
          "A sitemap helps search engines discover URLs. Keep checking the indexed page, the queries it appears for, and the value it provides to someone choosing a local service.",
      },
    ],
    related: ["/services/local-seo", "/website-and-content-writing-for-small-business"],
    sources: [
      {
        label: "Google Search Central SEO starter guide",
        href: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
      },
    ],
  },
  {
    slug: "website-redesign-for-small-business",
    keywords: ["website redesign for small business", "website redesign services"],
    title: "Website Redesign Services for Small Business Owners",
    description:
      "Plan a redesign around the URLs, enquiries, and integrations you need to keep. Includes a launch-day handover checklist.",
    intro:
      "Website redesign services should protect the calls you already receive. Tell us which pages customers use and which tasks frustrate them. We’ll plan what to keep, what to rebuild, and how to check the booking route on launch day.",
    sections: [
      {
        heading: "Decide what is worth rebuilding",
        paragraphs: [
          "If your only problem is a long estimate form, try a shorter version on one busy page first. If customers cannot find the right service, the layout breaks on mobile and your team cannot edit the site, ask for a redesign proposal.",
          "For example, a roofer might keep the roof repair URL, move storm damage photos beside the estimate button and send requests to the correct branch by ZIP code. Ask us to price design, copy, migration and booking integration separately from monthly care.",
        ],
      },
      {
        heading: "Map the old site to the new one",
        paragraphs: [
          "Export the current URLs and mark the pages that attract search visits, receive referrals, or appear on printed materials. Keep useful addresses where possible. Where a page moves, map its old address directly to the closest relevant replacement. Record the owner of every form and booking integration.",
        ],
      },
      {
        heading: "Rehearse launch with an actual enquiry",
        paragraphs: [
          "Test the priority journeys on a staging copy. On launch day repeat the checks on the public domain, including old links, mobile menu, phone actions, form validation, confirmation, and inbox delivery. Give the owner access to the domain and a written route for reporting problems.",
        ],
      },
      {
        heading: "Request two versions of the quote",
        paragraphs: [
          "Ask us to price a focused improvement to your busiest service page alongside a full rebuild. Compare what each option does for customers on a phone, which systems must be reconnected and who checks the first live enquiry. Agree on a fallback if the booking system fails on launch day.",
        ],
      },
    ],
    example: {
      title: "A QR code on a work van",
      text: "A van links to an old estimates page. The new design moves the form into a service page. Scan the code on a phone after launch and complete the request so the physical sign keeps working.",
    },
    checklist: [
      "Record valuable old URLs.",
      "Agree on redirections and account access.",
      "Retest live forms and booking notifications.",
    ],
    measurement:
      "Compare relevant search visits, qualified requests, and delivery failures before and after launch. Check changes by landing page so one broken route is visible.",
    faqs: [
      {
        question: "Do I need to replace every page?",
        answer:
          "Keep accurate pages that already answer the customer’s question. Spend the redesign budget on weak journeys, dated information, and technical problems you can identify.",
      },
    ],
    related: [
      "/blog/website-redesign-cost",
      "/conversion-optimization-for-small-business-website",
      "/seo-checklist-for-local-small-business-websites",
    ],
  },
  {
    slug: "best-website-design-agencies-for-small-businesses",
    keywords: [
      "best website design agencies for small businesses",
      "website designers for small business near me",
      "design websites for small business",
    ],
    title: "Best Website Design Agencies for Small Businesses — A Buyer’s Test",
    description:
      "Compare a local studio, a freelancer and an agency using one shop brief. See two sample layouts and the questions to ask before paying a deposit.",
    intro:
      "“Best website design agencies for small businesses” gives you a long list. Narrow it down with a five-minute test. Hand the designer your phone and ask them to find today’s opening hours, get directions and request a quote on a site they built. Watch where they hesitate.",
    sections: [
      {
        heading: "Who should get the first call?",
        paragraphs: [
          "For a single shop that changes its window displays every week, ask a local studio to quote on-site photography and training for your staff. For a brochure site with approved text and photos, a freelance designer who can show you the editing screen may be enough.",
          "If a quote needs to reach different people by service area, ask an agency to demonstrate the routing. We sell that service at GetLeadLocal. Our Starter plan begins at $297 USD a month, or $3,564 over twelve months before extras. Ask for a separate price for custom routing before comparing it with a one-time build.",
        ],
      },
      {
        heading: "Send one brief to three designers",
        paragraphs: [
          "“We run a repair shop with a retail counter. Customers call to ask whether we’re open on Saturday, where to park and whether you can repair a bike bought elsewhere. Show me what you’d put at the top of the page. Then show me how I’d change the opening hours on a holiday weekend.”",
          "If the answers arrive as three different prices, ask each bidder to mark photography, copy, hosting, edits and transfer costs as included or extra. A difference in price often comes down to who is doing the work after launch.",
        ],
      },
      {
        heading: "Ask for a walkthrough you can verify",
        paragraphs: [
          "Give each agency the same brief. Explain your priority service, service area, current tools, and who answers the phone. Ask how a mobile visitor would request an estimate and where that request would land. Ask permission before contacting a past client for a reference.",
        ],
      },
      {
        heading: "Decide how much local presence matters",
        paragraphs: [
          "For on-site photography or in-person training, ask who travels and what is included. For a remote build, check meeting times, response hours, account ownership, and the handover process. Ask the person who will design the site to explain the trade-offs in their proposal.",
        ],
      },
    ],
    example: {
      title: "A side-by-side shortlist",
      text: "One agency offers a nearby photographer. Another can integrate the estimator’s existing calendar. If the business already has approved images but loses survey bookings, a demonstration of the calendar handoff gives the owner a better basis for a decision.",
    },
    checklist: [
      "Send an identical brief.",
      "Request a relevant reference or live walkthrough.",
      "Compare support, ownership, and the cost of future edits.",
    ],
    measurement:
      "Score each proposal against your must-have tasks. Document which tasks were demonstrated, which were promised in writing, and which remain outside the scope.",
    faqs: [
      {
        question: "How do I find website designers for small business near me?",
        answer:
          "Ask local business owners who built their sites, then verify the designer’s location, availability, and relevant work directly. If in-person work is essential, put that requirement in the brief.",
      },
    ],
    related: ["/website-packages-for-small-business", "/website-redesign-for-small-business", "/website-and-content-writing-for-small-business", "/pricing"],
  },
  {
    slug: "small-business-website-design-for-lawn-care-tradesman-entrepreneurs",
    keywords: ["small business website design for lawn care tradesman entrepreneurs"],
    title: "Small Business Website Design for Lawn Care Tradesman Entrepreneurs",
    description:
      "Plan a lawn care site around route density, recurring mowing, real job photos, and estimate requests your crew can schedule.",
    intro:
      "Small business website design for lawn care tradesman entrepreneurs starts with your route. If you want more weekly mowing jobs close to existing customers, we can build the site around those neighbourhoods, the work you accept, and the information you need to price a visit.",
    sections: [
      {
        heading: "Separate recurring work from one-off jobs",
        paragraphs: [
          "Give weekly mowing and seasonal clean-ups distinct descriptions. Show what is included, how gate access works, and whether a site visit is needed. Use a real before-and-after photo with permission and explain the work completed.",
        ],
      },
      {
        heading: "Collect the details that affect dispatch",
        paragraphs: [
          "Ask for the service address or postcode, service type, and preferred contact method. If customers can send photos, let them do that after the initial request. Route recurring enquiries to the crew planner and explain when the customer can expect a response.",
        ],
      },
    ],
    example: {
      title: "A Thursday mowing route",
      text: "A crew has space near an existing Thursday route. Its service page names the neighbourhoods the crew covers and invites requests for recurring mowing. The estimator checks route fit before offering a visit.",
    },
    checklist: [
      "Name the route area.",
      "Distinguish repeat work from seasonal jobs.",
      "Test quote delivery to the person who schedules estimates.",
    ],
    measurement:
      "Track enquiries inside the route, estimates booked, recurring customers won, and travel time per added job.",
    faqs: [
      {
        question: "Should the site publish prices?",
        answer:
          "Publish a clear starting price only if it reflects work you can actually deliver. Explain which factors require an estimate, such as access, slope, frequency, or overgrowth.",
      },
    ],
    related: ["/industries/landscaping", "/website-and-content-writing-for-small-business"],
  },
];

export const WEBSITE_GUIDES: MarketingGuide[] = articles.map((article) => ({
  ...article,
  category: "websites",
  published: "2026-11-22",
  updated: ["best-website-design-agencies-for-small-businesses", "website-and-content-writing-for-small-business"].includes(article.slug) ? "2026-12-30" : ["website-packages-for-small-business", "website-management-services-for-small-businesses", "website-redesign-for-small-business"].includes(article.slug) ? "2026-12-26" : "2026-11-26",
  contactCta: "Discuss my website project",
}));
