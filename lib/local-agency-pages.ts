import { PLUMBING_SERVICES } from "./plumbing-services";
import { SPECIALTY_SERVICES } from "./specialty-services";
import { TRADE_MARKETING } from "./trade-marketing";
import { LOCAL_TRADES } from "./local-trades";
import { AGENCY_OFFERS } from "./agency-offers";
import { CONTRACTOR_SERVICES } from "./contractor-services";
import { REMAINING_SERVICE_PAGES } from "./remaining-service-pages";
import { WEBSITE_ADVERTISING_PAGES } from "./website-advertising-pages";

interface AgencySection {
  heading: string;
  copy: string;
  link?: { href: string; label: string };
}

export interface LocalAgencyPage {
  slug: string;
  title: string;
  description: string;
  intro: string;
  action: string;
  brief?: { label: string; headline: string; items: { question: string; answer: string }[] };
  sections: AgencySection[];
}

export const LOCAL_AGENCY_PAGES: LocalAgencyPage[] = [
  ...PLUMBING_SERVICES,
  ...SPECIALTY_SERVICES,
  ...TRADE_MARKETING,
  ...LOCAL_TRADES,
  ...AGENCY_OFFERS,
  ...CONTRACTOR_SERVICES,
  ...WEBSITE_ADVERTISING_PAGES,
  ...REMAINING_SERVICE_PAGES,
  {
    slug: "painting-lead-generation",
    title: "Painting Lead Generation for Local Painting Companies",
    description: "Discuss a marketing plan for painting estimates in your service area and the projects your team wants.",
    intro: "Painting lead generation should connect your business with customers who need the work your painters can deliver. GetLeadLocal can help plan marketing for the project types and locations that fit your schedule.",
    action: "Discuss painting enquiries",
    sections: [
      { heading: "Choose your preferred painting work", copy: "Tell us whether you want interior repaints, exterior work, commercial projects, or another service. Include your service radius, minimum job size, and the weeks your crew has availability." },
      { heading: "Show the projects you want to repeat", copy: "Share real before-and-after photographs you have permission to use. Explain preparation, surfaces, and the work completed so a prospective customer can understand your service." },
      { heading: "Reach nearby customers", copy: "We can review your local search presence and discuss a paid search campaign for the services you choose. You approve the campaign scope and advertising budget.", link: { href: "/google-ads-for-painters", label: "Explore Google Ads for painters" } },
      { heading: "Make estimates easy to request", copy: "A form can ask for the location, interior or exterior work, and the preferred contact method. Your team can confirm the scope before scheduling a visit." },
      { heading: "Follow open estimates", copy: "Record the visit, proposal date, and agreed follow-up. Review enquiries by source and compare estimates with booked projects after customers have had time to decide." },
      { heading: "Discuss your next campaign", copy: "Bring your website, current service area, and examples of suitable jobs. We will discuss the work and fees before you decide.", link: { href: "/contact", label: "Contact GetLeadLocal" } },
    ],
  },
  {
    slug: "pest-control-lead-generation",
    title: "Pest Control Marketing and Lead Generation",
    description: "Plan pest control marketing around your service area, supported treatments, and appointment capacity.",
    intro: "Pest control marketing can fill gaps on an existing route or bring in new inspection requests. Tell us which kind of work you want to book. GetLeadLocal can plan marketing around your service area, appointment capacity, and approved treatments.",
    action: "Discuss pest control enquiries",
    sections: [
      { heading: "Choose the treatments to promote", copy: "List the pests and properties your team can serve, the relevant service areas, and the hours your office can answer. Confirm any required qualifications with your own team before promoting a service." },
      { heading: "Explain the first visit", copy: "A homeowner asking about ants this week and a property manager comparing quarterly service need different information. We can offer an inspection request for the first visitor and a site walkthrough for the second. Your office confirms the property type, ZIP code and visit schedule before booking." },
      { heading: "Reach people searching for help", copy: "We can discuss Google Ads for the services you select and review search terms that produce unsuitable calls. You approve the management scope and advertising budget.", link: { href: "/google-ads-for-pest-control", label: "Explore pest control Google Ads" } },
      { heading: "Route the enquiry to your office", copy: "Ask for the property location, the reported pest, and a contact method. Your team can confirm service eligibility and arrange the appropriate appointment." },
      { heading: "Track appointments and follow-up", copy: "For a recurring plan, record the first paid visit and whether the customer continues after the next scheduled service. For one-time jobs, track completed visits and travel time. Compare those outcomes by source before expanding to another town." },
      { heading: "Agree on a practical plan", copy: "Share the services, towns, and appointment capacity you want to promote. We will discuss the work, fees, and responsibilities before starting.", link: { href: "/contact", label: "Contact GetLeadLocal" } },
    ],
  },
  {
    slug: "handyman-lead-generation",
    title: "Handyman Lead Generation for Local Service Calls",
    description: "Discuss a handyman lead generation plan for the job types, towns, and appointment times your business can serve.",
    intro: "Handyman lead generation works best when a customer understands which jobs your business accepts. GetLeadLocal can help your business explain its services and create a clear route to request an appointment.",
    action: "Discuss handyman enquiries",
    sections: [
      { heading: "List the jobs you accept", copy: "Tell us which repairs and improvements you offer, where you travel, and your preferred job size. Confirm locally required licenses before promoting any regulated work." },
      { heading: "Set expectations before a call", copy: "Explain the kinds of work you handle and ask customers to describe the task and location. Your team can review the details before agreeing to an appointment." },
      { heading: "Help customers find you locally", copy: "We can review your website and business listing for accurate services, hours, and contact information. A clear service page helps visitors decide whether your business is a fit.", link: { href: "/services/local-seo", label: "Explore local SEO" } },
      { heading: "Make requests manageable", copy: "A short form can collect the job description, location, and preferred contact method. Agree who will respond and how customers should share photographs if needed." },
      { heading: "Review booked work", copy: "Record the source, job type, travel time, and outcome. Compare suitable bookings with the cost of a campaign after jobs have had time to close." },
      { heading: "Discuss a marketing plan", copy: "Share your website, services, and availability. We will discuss a scope and fees before you commit.", link: { href: "/contact", label: "Contact GetLeadLocal" } },
    ],
  },
  {
    slug: "electrician-lead-generation",
    title: "Electrician Lead Generation for Repairs and Panel Upgrades",
    description: "Compare calls for electrical repairs with panel upgrades. Plan ads around your travel area, estimator availability and booked jobs.",
    intro: "Electrician lead generation should help your office hear from customers who need the work your electricians can perform. GetLeadLocal can plan marketing around your service area, available appointments, and preferred electrical jobs.",
    action: "Discuss electrical enquiries",
    sections: [
      { heading: "Select the work your team wants", copy: "Tell us whether you want residential service calls, panel upgrades, commercial work, or another service. Share the towns you cover and any requirements your office uses to qualify a job." },
      { heading: "What should the office ask about an EV charger?", copy: "Try asking whether the customer already has the charger, where they park and who can approve work at the property. A tenant waiting for permission needs a different next step from an owner with a vehicle arriving Friday. Leave technical checks to the electrician." },
      { heading: "Reach people searching locally", copy: "A Google Ads test can focus on selected services and staffed hours. You approve the media budget, and we review search terms and calls that do not match the work you accept.", link: { href: "/google-ads-for-electricians", label: "Explore Google Ads for electricians" } },
      { heading: "Route enquiries to the right person", copy: "Choose who receives calls and forms, and what they need to know before booking. A panel upgrade estimate may need a property visit while a small repair may be scheduled by dispatch." },
      { heading: "Track jobs after the first call", copy: "A sample week might show eight repair visits completed and four panel estimates still open. Compare repair revenue now. Set a reminder to check the panel decisions next month. Counting all four as losses on Friday would make the repair campaign look better than it is." },
      { heading: "Agree on your plan", copy: "Share your current website and the jobs you want to grow. We will discuss the work, fees, advertising spend, and responsibilities before you decide.", link: { href: "/contact", label: "Contact GetLeadLocal" } },
    ],
  },
  {
    slug: "remodeling-lead-generation",
    title: "Remodeling Lead Generation for Project Estimates",
    description: "Plan marketing for kitchen and bathroom remodeling enquiries, site visits, and qualified project estimates.",
    intro: "Remodeling lead generation should help your team meet homeowners whose projects fit your services and schedule. GetLeadLocal can plan campaigns around the rooms, budgets, and locations you want to serve.",
    action: "Discuss remodeling enquiries",
    sections: [
      { heading: "Define a suitable project", copy: "Tell us your service area, preferred project size, and whether you handle kitchens, bathrooms, or full renovations. Share when your estimator can visit and when the crew could start.", link: { href: "/kitchen-remodeling-leads", label: "Compare kitchen project enquiries" } },
      { heading: "Show relevant completed work", copy: "Use real photographs and project details you have permission to share. Explain what your team did and the decisions the homeowner made, without suggesting every project will have the same cost or timeline.", link: { href: "/home-remodeling-marketing", label: "Plan marketing for home remodels" } },
      { heading: "Collect useful information", copy: "A request form can ask about the room, location, proposed work, and preferred contact method. Your team can discuss budget and schedule before deciding whether a site visit makes sense.", link: { href: "/bathroom-remodeling-marketing", label: "Qualify bathroom projects" } },
      { heading: "Choose how to reach customers", copy: "We can review local search pages or scope an advertising test for the service you want to grow. You approve the scope and budget before campaigns begin.", link: { href: "/google-ads-for-remodeling-companies", label: "Explore Google Ads for remodeling companies" } },
      { heading: "Follow the project to a decision", copy: "Keep the first conversation, site visit, proposal, and agreed follow-up date together. A homeowner may need time to compare scopes, so review campaigns after sufficient time for projects to close." },
      { heading: "Plan with your actual capacity", copy: "Share your website and examples of work you want more of. We will discuss the scope, expected response process, and fees before you commit.", link: { href: "/contact", label: "Talk about my remodeling business" } },
    ],
  },
  {
    slug: "cleaning-business-lead-generation",
    title: "Cleaning Business Lead Generation for Recurring Contracts",
    description: "Plan cleaning business lead generation around the properties, service areas, and contracts your team can handle.",
    intro: "Cleaning business lead generation should help you speak with customers whose properties and schedules fit your team. GetLeadLocal can help plan local marketing for the cleaning services you want to book.",
    action: "Discuss cleaning enquiries",
    sections: [
      { heading: "Choose the properties you serve", copy: "Tell us whether you focus on homes, offices, move-out cleans, or another service. Set your service radius and the days your staff can take additional work." },
      { heading: "Explain what a customer can request", copy: "A homeowner may want a recurring visit while an office manager may need an after-hours walkthrough. Describe what you offer and confirm the scope before providing a quote." },
      { heading: "Make the first contact easy", copy: "A form can ask for the property type, location, desired frequency, and a contact number. Make it clear when your office will respond and who will arrange an estimate." },
      { heading: "Select a local channel", copy: "We can review your local search presence or discuss an advertising test in the neighborhoods you serve. You approve the marketing scope and advertising budget.", link: { href: "/cleaning-business-seo", label: "Explore cleaning business SEO" } },
      { heading: "Compare contract outcomes", copy: "Record the source, property type, walkthrough, quote, and whether the customer books recurring visits. Compare recurring contract value and staffing needs as well as the cost of the enquiry." },
      { heading: "Discuss your next steps", copy: "Share your website and the work your team wants more of. We will discuss a practical plan, responsibilities, and fees before starting.", link: { href: "/contact", label: "Talk about my cleaning business" } },
    ],
  },
  {
    slug: "contractor-marketing-services",
    title: "Contractor Marketing Services for More Suitable Enquiries",
    description: "Plan contractor marketing around the services, locations, and jobs your business wants to grow.",
    intro: "Contractor marketing services should help your business reach customers who need the work your crews can deliver. GetLeadLocal can review your website, local search presence, advertising, and enquiry process to build a plan around the jobs you want.",
    action: "Discuss my contractor marketing plan",
    sections: [
      { heading: "Start with the work your team can take", copy: "Tell us which services you want to grow, where your crews work, and how many extra jobs you can handle. A remodeler seeking kitchen projects has a different sales process from a plumbing company answering emergency calls.", link: { href: "/done-for-you-marketing", label: "See which marketing tasks we can manage" } },
      { heading: "Help a customer decide to contact you", copy: "We review whether your website explains your services, service area, and next step. With your permission, photographs of real work and clear project descriptions can help a homeowner understand what your company does.", link: { href: "/contractor-website-design", label: "Explore contractor website design" } },
      { heading: "Be present when local customers search", copy: "We can review your business listing and service pages for accurate contact details and useful information. Any local SEO work is scoped around your actual business and locations.", link: { href: "/seo-for-contractors", label: "See contractor SEO services" } },
      { heading: "Choose an advertising test", copy: "For a service you want to promote now, we can discuss a search or social advertising campaign. You approve the proposed work and advertising budget before a campaign starts.", link: { href: "/google-ads-for-contractors", label: "Explore Google Ads for contractors" } },
      { heading: "Follow each enquiry to an outcome", copy: "Agree who answers calls and who follows up forms. Record the service, location, estimate, and outcome so you can see which enquiries turn into the work you want.", link: { href: "/appliance-repair-leads", label: "See how repair bookings are qualified" } },
      { heading: "Agree on the scope and costs", copy: "Bring your website, service area, and recent examples of good jobs. We will discuss what to work on first, who will do it, and how the fee and any advertising spend are separated.", link: { href: "/pricing", label: "Review our monthly packages" } },
    ],
  },
  {
    slug: "roofing-lead-generation",
    title: "Roofing Lead Generation for Inspection and Estimate Requests",
    description: "Discuss a roofing lead generation plan built around your service area, inspection capacity, and the jobs your crew wants.",
    intro: "Roofing lead generation should bring your team requests it can inspect and estimate. GetLeadLocal can plan marketing around the roofing services you offer, the locations you cover, and the calls your office can answer.",
    action: "Discuss roofing enquiries",
    sections: [
      { heading: "Define a useful roofing enquiry", copy: "Tell us the roof types, repair work, replacement projects, and travel radius you accept. Separate urgent leaks from planned replacements so your office can route each request appropriately.", link: { href: "/commercial-roofing-leads", label: "Plan commercial roofing bids" } },
      { heading: "Show customers how to request an inspection", copy: "We review the page and business listing a homeowner sees before calling. Clear service details, real project photos, and a working phone number help customers understand what to do next." },
      { heading: "Plan a local search campaign", copy: "If you choose Google Ads, we can scope a campaign for the services and hours you select. We will discuss the advertising budget and review search terms that produce unsuitable calls.", link: { href: "/services/google-ads", label: "Explore Google Ads management" } },
      { heading: "Keep inspections and estimates moving", copy: "Record the location, inspection date, estimate value, and the next agreed follow-up. Give each open estimate an owner so it does not disappear during a busy week." },
      { heading: "Compare cost with signed jobs", copy: "Track answered calls, in-area inspections, estimates, and signed projects by source. Give estimates time to close before dividing campaign costs by signed jobs.", link: { href: "/contractor-marketing-services", label: "Explore contractor marketing services" } },
      { heading: "Discuss your roofing plan", copy: "Bring the towns you cover, current website, and the number of inspections you can handle. We will discuss the scope, budget, and how new enquiries should reach your team.", link: { href: "/blog/how-to-get-roofing-jobs", label: "Read how to get roofing jobs" } },
    ],
  },
  {
    slug: "google-ads-for-contractors",
    title: "Google Ads for Contractors Seeking Local Enquiries",
    description: "Get a Google Ads plan for the contractor services, locations, and working hours your team wants to promote.",
    intro: "Google Ads for contractors can put your services in front of people searching for help in your area. GetLeadLocal can plan and manage a campaign around the jobs your team wants and the hours someone can answer.",
    action: "Discuss contractor Google Ads",
    sections: [
      { heading: "Pick one service to promote", copy: "Start with a service your team has capacity to deliver. A flooring company may choose installation estimates, while an electrician may choose panel upgrades. Tell us the locations and job types you accept." },
      { heading: "Match the ad to the customer's request", copy: "We can organize a campaign around the selected services and send visitors to a relevant page. That page should explain the work, your service area, and how to call or request a quote." },
      { heading: "Control where the budget goes", copy: "You approve the advertising budget and management scope. We review the search terms, service area, and schedule during the campaign and discuss changes when unsuitable enquiries appear." },
      { heading: "Prepare the person answering", copy: "Agree who receives calls and forms, what details to collect, and when to follow up. We can test the route to the office before directing visitors to it." },
      { heading: "Measure booked work", copy: "Record suitable calls, appointments, estimates, and jobs. A cheaper click is less useful if it does not reach a customer your business can serve. Allow time for estimates to close before comparing results." },
      { heading: "Request a campaign proposal", copy: "Share the service you want to promote, your service area, and the budget you are considering. We will explain the proposed management work and keep advertising spend separate from the agency fee.", link: { href: "/services/google-ads", label: "See Google Ads management" } },
    ],
  },
  {
    slug: "home-services-marketing-agency",
    title: "Home Services Marketing Agency for Local Contractors",
    description: "Get a practical marketing plan for your home service business, from local visibility to a quote request your office can follow up.",
    intro: "A home services marketing agency should understand the jobs your crew can take and the areas you serve. GetLeadLocal can help you connect your website, local search presence, advertising, and enquiry follow-up around those goals.",
    action: "Discuss my home service marketing plan",
    sections: [
      { heading: "Choose the jobs you want to book", copy: "Tell us which services are profitable, where your trucks operate, and how many additional jobs your team can handle. A company with open maintenance appointments may need a different campaign from one seeking replacement estimates." },
      { heading: "Help customers find the right service", copy: "We review your website and local business listing for the services, towns, hours, and contact details customers need. Real project photos and clear information help a visitor decide whether to request an estimate." },
      { heading: "Plan advertising around available capacity", copy: "If you want to test paid search, we can scope a campaign for a specific service and location. You approve the work and media budget, while your office tells us which calls are suitable.", link: { href: "/services/google-ads", label: "See Google Ads management" } },
      { heading: "Give every enquiry an owner", copy: "We can review how calls and forms reach your team and discuss a follow-up process. A missed call and a form submitted after hours need a clear route to the person who can respond." },
      { heading: "Measure enquiries through to booked work", copy: "Record the source, service, location, and result of each enquiry. Compare the cost of a campaign with booked jobs after customers have had time to make a decision." },
      { heading: "Discuss a plan and budget", copy: "Bring your website address, service area, and the jobs you want more of. We will discuss the starting point, the work involved, and the cost before you decide.", link: { href: "/landscaping-marketing-agency", label: "Explore marketing for landscaping companies" } },
    ],
  },
  {
    slug: "landscaping-marketing-agency",
    title: "Landscaping Marketing Agency for Better-Fit Projects",
    description: "Discuss a landscaping marketing plan focused on your service area, the projects you want, and a clear way for customers to request estimates.",
    intro: "A landscaping marketing agency should know whether you want weekly maintenance contracts, planting work, or full garden transformations. GetLeadLocal can build a plan around the work your team wants to take and the customers you can serve.",
    action: "Discuss my landscaping marketing plan",
    sections: [
      { heading: "Choose your project mix", copy: "Tell us whether your crews have space for recurring maintenance or larger installations. Include your minimum job size and service radius so the enquiry process can collect information your estimator needs.", link: { href: "/blog/how-to-get-lawn-care-customers", label: "Fill openings on a mowing route" } },
      { heading: "Show the work customers can request", copy: "Use photographs of completed work you have permission to share. Explain the services you provided, the site conditions, and what the customer can expect during an estimate." },
      { heading: "Reach people searching locally", copy: "We can review the business listing and service pages customers see when searching for landscaping. Confirm the towns, hours, services, and contact details your business actually supports.", link: { href: "/landscaping-seo-company", label: "Explore landscaping SEO" } },
      { heading: "Make a site visit easy to arrange", copy: "A form can ask for the property location, project type, and preferred contact method. Your office can use those details to decide whether a site visit is the right next step." },
      { heading: "Track estimates through the season", copy: "Keep maintenance enquiries separate from installation estimates. Review the source, project value, site visit, and decision date so you can compare campaigns after prospects have had time to respond." },
      { heading: "Agree on the first project", copy: "Share your current website, the services you want to grow, and a few examples of recent work. We will discuss a practical scope, your budget, and who will respond to new requests.", link: { href: "/flooring-marketing-agency", label: "Explore marketing for flooring companies" } },
    ],
  },
  {
    slug: "flooring-marketing-agency",
    title: "Flooring Marketing Agency for Installers and Showrooms",
    description: "Plan flooring marketing around residential estimates or commercial bid invitations, with a clear path from enquiry to measurement.",
    intro: "A flooring marketing agency should understand the difference between a homeowner requesting a room measurement and a commercial buyer preparing a bid. GetLeadLocal can plan your website and campaigns around the opportunities your team wants.",
    action: "Discuss my flooring marketing plan",
    sections: [
      { heading: "Pick the work your team wants", copy: "Choose the flooring materials, project sizes, and service area your installers can handle. Separate residential installations from commercial work because the people involved and buying timelines differ." },
      { heading: "Show what an estimate includes", copy: "Use real project examples to explain installation, removal, subfloor preparation, and other details customers ask about. Confirm the scope for each project rather than promising the same process for every floor." },
      { heading: "Help local buyers find your services", copy: "We review service pages and your business listing for accurate details and clear contact options. If a showroom has staffed opening hours, include them so customers can plan a visit.", link: { href: "/flooring-seo-company", label: "Explore flooring SEO" } },
      { heading: "Qualify the request", copy: "A residential form can ask about materials, approximate room size, and location. For commercial projects, include the facility type, expected work date, and how the estimator can request plans." },
      { heading: "Follow the opportunity to a decision", copy: "Track requests, measuring visits, quotes, and signed jobs. Compare marketing spend with signed projects after allowing time for the buyer to review their estimate.", link: { href: "/commercial-flooring-leads", label: "Explore commercial flooring enquiries" } },
      { heading: "Discuss a plan for your schedule", copy: "Bring your website, the towns you cover, and examples of projects you want more of. We will discuss which channel and quote process to work on first and provide a scope before starting.", link: { href: "/flooring-lead-generation-service", label: "Review flooring lead generation" } },
    ],
  },
  {
    slug: "contractor-website-design",
    title: "Contractor Website Design for More Quote Requests",
    description: "Get a contractor website that shows your work, explains your service area, and makes it easy for homeowners to request an estimate.",
    intro: "Contractor website design should help a homeowner decide whether to contact your business. GetLeadLocal builds and maintains websites that explain the jobs you take, show your work, and give customers a clear way to request an estimate.",
    action: "Discuss my contractor website",
    sections: [
      { heading: "Make your best work easy to see", copy: "Choose projects you would like to repeat. Share photographs you have permission to use, the materials involved, and what the homeowner asked you to solve. We can organize those details into a gallery that helps prospects recognize the kind of work you do." },
      { heading: "Answer the questions that affect an estimate", copy: "A flooring installer might need room sizes and an installation address. A roofer might need to know whether the caller wants a repair or a full replacement. We plan the form around the details your office needs for the next conversation.", link: { href: "/lead-generation-website-design", label: "See how we design quote forms" } },
      { heading: "Reach the right person on a phone", copy: "We check the click-to-call button and quote form on mobile. Tell us who answers calls, where requests should go, and when someone will follow up so customers know what to expect." },
      { heading: "Build around your real service area", copy: "We use the towns and services you actually cover when planning your pages. If a customer outside your driving area asks for a visit, your site should make those boundaries clear before your team spends time preparing a quote.", link: { href: "/web-design-and-seo-services", label: "Plan website design and SEO together" } },
      { heading: "Choose a website package", copy: "The Starter package is $297 per month in US dollars and includes up to five core pages, hosting, SSL, maintenance, forms and basic on-page SEO. Taxes and applicable third-party charges are separate. We provide the project scope and terms before you commit.", link: { href: "/pricing", label: "See package details" } },
      { heading: "Bring your plans to a website consultation", copy: "Send us your current website if you have one, the services you want to promote, and any project photos. We will discuss the pages, the quote process, and the work involved in launching your site.", link: { href: "/services/websites-for-small-businesses", label: "Explore website development" } },
    ],
  },
  {
    slug: "seo-for-contractors",
    title: "SEO for Contractors Who Want More Local Enquiries",
    description: "Ask GetLeadLocal to review your contractor website and local search presence for the services and areas where you want more work.",
    intro: "SEO for contractors starts with the jobs and locations your business wants to serve. GetLeadLocal can review your website and business listing, then propose practical changes to help nearby customers find your services and contact your team.",
    action: "Request a contractor SEO review",
    sections: [
      { heading: "Choose the jobs you want to grow", copy: "Tell us which services your crews have capacity for and where you can work profitably. A plumbing company may want more planned water heater replacements while its emergency schedule is already full. Those goals shape which pages to review first.", link: { href: "/pool-company-seo", label: "See how pool companies plan route coverage" } },
      { heading: "Make service pages useful to customers", copy: "We look for the questions a customer needs answered before requesting an estimate. Service details, genuine project photos, and clear contact options can help visitors understand whether your business is a fit.", link: { href: "/locksmith-seo", label: "See how locksmiths can explain emergency callouts" } },
      { heading: "Keep your business listing accurate", copy: "We review your Google Business Profile for accurate hours, contact information, services, and service area. Any changes depend on your actual business information and Google’s eligibility rules.", link: { href: "/google-business-profile-optimization-service", label: "Explore business profile optimization" } },
      { heading: "Find technical issues that block customers", copy: "We check whether important pages load on phones, whether their titles describe the work, and whether search engines can reach them. We also look for a working route from the service page to your phone or form.", link: { href: "/garage-door-seo", label: "Review a garage door repair call path" } },
      { heading: "Review calls through to booked work", copy: "Your team can record which calls came from search, whether they were within your service area, and whether they booked. We use that feedback to choose the next improvement instead of judging the work only by visits." },
      { heading: "Discuss the scope and monthly cost", copy: "The Growth package includes ongoing local SEO and Google Business Profile optimization. Ask us what the work would cover for your business and what information we need from you before recommending a plan.", link: { href: "/pricing", label: "Review monthly packages" } },
    ],
  },
  {
    slug: "google-business-profile-optimization-service",
    title: "Google Business Profile Optimization Service for Local Businesses",
    description: "Get help reviewing your Google Business Profile, business details, services, and enquiry routes with a local marketing plan from GetLeadLocal.",
    intro: "Google Business Profile optimization service helps your business present accurate information to nearby customers. GetLeadLocal can review your listing with you and identify practical changes to its services, business details, and links.",
    action: "Request a business profile review",
    sections: [
      { heading: "Confirm that customers can reach you", copy: "We check the business name, phone number, hours, and website link against the information you provide. If your office closes before your technicians stop work, we discuss how to describe your actual availability." },
      { heading: "Describe the work you really do", copy: "Choose categories and services that reflect the work you offer. A landscaping company that installs patios as well as maintaining lawns should help customers understand both, without claiming services its crew cannot deliver." },
      { heading: "Use your real service area and photos", copy: "We help you review the service area and add real, approved photographs of your work or team. We use your actual business details and follow Google’s rules for the way your business serves customers." },
      { heading: "Make the next step clear", copy: "A customer may call directly from your listing or visit your website. We test the contact path and make sure a service page gives them enough information to decide whether to ask for a quote." },
      { heading: "Ask for genuine customer feedback", copy: "We can discuss a review request process for customers after a completed job. Your team should ask honestly and respond to feedback in line with Google’s review policies." },
      { heading: "Agree on the work and reporting", copy: "Tell us whether you already manage the listing and which locations you serve. We will review the current profile, explain the proposed work, and discuss how you will track enquiries.", link: { href: "/services/local-seo", label: "See our local SEO services" } },
    ],
  },
  {
    slug: "local-business-marketing-agency",
    title: "Local Business Marketing Agency for More Nearby Customers",
    description: "Tell GetLeadLocal which services and towns you want more bookings from. Get a marketing plan built around your service area, crew capacity, and budget.",
    intro: "A local business marketing agency should know which jobs are worth the drive. Tell GetLeadLocal where you work and what you want to book. We’ll help nearby customers find those services and reach the person who can give them a quote.",
    action: "Plan marketing for my service area",
    sections: [
      {
        heading: "Which towns do you want more work in?",
        copy: "Take a look at your last week of bookings. Two calls on the same street might make a profitable morning, while a single small repair an hour away can tie up a van until lunch. We use your preferred towns, job sizes, and travel limits to decide where to focus.",
      },
      {
        heading: "What should customers find you for?",
        copy: "A flooring installer who wants whole-home projects needs different enquiries from one who can fit in small repairs. We review how your business listing and website describe the work, then use your own project photos and service details to help customers decide whether to call.",
        link: { href: "/services/local-seo", label: "See what our local SEO service covers" },
      },
      {
        heading: "Where will the first enquiries come from?",
        copy: "If your repair crew has space this week, we can scope search ads for the towns and hours you cover. If referrals already bring people to your site but the phone stays quiet, we’ll look at what they see before asking you to buy more traffic.",
      },
      {
        heading: "Who picks up when a customer calls?",
        copy: "We walk through a test enquiry with you. A shop with a receptionist can invite callers to book straight away. An owner working on site may be better served by a short quote form that asks for the town, service, and best callback time.",
        link: { href: "/digital-marketing-agency-for-local-businesses", label: "Connect your ads, website, and enquiry follow-up" },
      },
      {
        heading: "How will you know which towns pay off?",
        copy: "Keep the town and outcome beside each enquiry. If one area sends ten calls and no jobs while another sends three calls and two bookings, review the job values and travel costs before choosing where the next part of your budget goes.",
      },
      {
        heading: "What should we cover on the first call?",
        copy: "Bring your website, the places you serve, and two examples of work you would happily take again. We’ll discuss where there is room in your calendar and what we would change first. You can ask for the scope and costs before deciding.",
        link: { href: "/marketing-agency-for-local-business", label: "See how to compare a proposal and budget" },
      },
    ],
  },
  {
    slug: "digital-marketing-agency-for-local-businesses",
    title: "Digital Marketing Agency for Local Businesses Seeking More Bookings",
    description: "Already paying for clicks? GetLeadLocal reviews your ads, website, and booking process to find where customers drop off and scope the work to fix it.",
    intro: "A digital marketing agency for local businesses can help when people click your ads but few become customers. We follow the same steps a customer takes, from the search or social ad to the phone call, form, or booking, and show you where that journey breaks down.",
    action: "Review my ads and website",
    sections: [
      {
        heading: "Where are enquiries getting lost?",
        copy: "Show us a campaign you already pay for. We open the ad on a phone, follow its link, and try the next step ourselves. A boiler replacement ad that lands on a general repairs page gives the homeowner more work before they can even request a survey.",
      },
      {
        heading: "Which advertising channel fits the decision?",
        copy: "Someone searching for a same-day appointment is ready to act. Someone considering a garden redesign may want to see a finished project first. We can scope Google Search for the first situation or Facebook and Instagram creative for the second, with a budget you approve.",
        link: { href: "/services/google-ads", label: "Explore managed Google Ads" },
      },
      {
        heading: "Can your existing website take the booking?",
        copy: "We check the page your ad actually opens. Can a visitor confirm the service, see whether you cover their address, and use the form on a phone? Sometimes a clearer booking link or a smaller form is the whole first project.",
        link: { href: "/services/websites-for-small-businesses", label: "See our website and booking options" },
      },
      {
        heading: "Who receives the request after the customer clicks send?",
        copy: "We test where the enquiry lands and how the customer knows it arrived. If a clinic’s forms go to a general inbox while reception works from a booking system, we’ll agree how the two should connect and who will return appointment requests.",
      },
      {
        heading: "Which numbers tell you it worked?",
        copy: "Start with one campaign and record enquiries, appointments booked, and appointments attended. If spend stays level and more people attend, the change may be worth extending. If form submissions rise but bookings stay flat, review the requests with the person answering them.",
      },
      {
        heading: "What do we need to review your setup?",
        copy: "Send your website address, the service you advertise, and what customers are meant to do next. Tell us what you see happening instead. We’ll discuss the first fix, how to test it, and what it would cost you.",
      },
    ],
  },
  {
    slug: "marketing-agency-for-local-business",
    title: "Marketing Agency for Local Business Owners Comparing Proposals",
    description: "Hiring your first marketing agency? Compare fees, ad spend, deliverables, account access, and reporting. Ask GetLeadLocal for a proposal for your business.",
    intro: "A marketing agency for local business owners should make it easy to see what you’re paying for. If you’re hiring help for the first time or replacing a provider, ask GetLeadLocal for a proposal you can compare line by line against your current costs.",
    action: "Request a proposal for my business",
    sections: [
      {
        heading: "What work are you actually buying?",
        copy: "Ask which service the agency will promote, what it will create or change, and who will do the work. For a plumber, a useful first scope might cover a boiler installation page, a search campaign for two towns, and a test call to the office. Each item gives you something concrete to review.",
        link: { href: "/local-business-marketing-agency", label: "Plan around the jobs and towns you want" },
      },
      {
        heading: "How much of the quote goes to advertising?",
        copy: "Ask for setup work, ongoing management, ad spend, and any software charges on separate lines. Two proposals with the same monthly total can leave very different amounts to reach customers. Tell us your spending limit so we can show what fits inside it.",
      },
      {
        heading: "What can you afford to spend on a new customer?",
        copy: "Suppose you can spend $100 to win a typical job and still make the profit you need. If one in four qualified quotes becomes paid work, that gives you $25 per qualified quote to cover acquisition costs. Use your own margins and close rate when weighing a proposal.",
      },
      {
        heading: "Who controls your accounts and customer enquiries?",
        copy: "Before signing, confirm who has admin access to the ad account, domain, website, and enquiry records. If you already work with a provider, check what you can take with you and how calls and forms will keep reaching you during a handover.",
      },
      {
        heading: "What will you review together?",
        copy: "Agree on the question your report should answer. A dental practice filling hygiene appointments may care about cost per attended visit. A builder quoting extensions may need to track site visits through to signed projects over several months. Ask how your team can supply those outcomes.",
      },
      {
        heading: "What happens before you commit?",
        copy: "Share your service, budget range, and any existing agreement you need to work around. On the call we’ll discuss responsibilities on both sides, what needs your approval, and the terms to check in the written proposal. You can then decide whether the work fits your business.",
      },
    ],
  },
];
