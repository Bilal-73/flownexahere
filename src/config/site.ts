/**
 * Flow Nexa site configuration — the one file to edit for contact details,
 * pricing, toggles and copy that appears in several places.
 *
 * Conventions
 * - Any string starting with "TODO" is a placeholder. Links with a TODO value
 *   are hidden in production builds and shown with a visible TODO marker in
 *   `npm run dev`. Every TODO is listed in REVIEW_NEEDED.md.
 * - Never put personal accounts here: agency accounts only.
 * - Analytics IDs are NOT stored here; they come from environment variables
 *   (see .env.example and README.md). Only the variable names live here.
 */

export type ServiceKey = "rag-chatbot" | "workflow-automation" | "data-insights" | "custom-software";

export interface PackagePrice {
  /** Starting price, in `pricing.currency`. Edit freely. */
  from: number;
  /** Short note under the price, e.g. "one-off". */
  note: string;
  /** Typical delivery time shown on the card. */
  timeline: string;
}

export interface SocialLink {
  label: string;
  href: string;
  /** Icon name from src/components/Icon.astro */
  icon: "linkedin" | "instagram" | "github" | "x" | "upwork" | "fiverr" | "link";
}

export const site = {
  name: "Flow Nexa",
  legalName: "Flow Nexa",
  url: "https://flownexahere.live",
  tagline: "AI chatbots, automation and computer vision",
  description:
    "We build AI that takes repetitive work off your team: chatbots, automations and computer vision. Fixed quote before we start, and you own the code.",
  locale: "en",
  /** Where the agency is based (used in JSON-LD and the footer). */
  location: { country: "Pakistan", countryCode: "PK", servesWorldwide: true },

  contact: {
    /** Agency inbox. Rendered obfuscated (assembled by JS) to deter scrapers. */
    email: "flownexahere@gmail.com",
    /**
     * WhatsApp number in international format, digits only.
     * TODO(owner): confirm this is the agency WhatsApp (ideally WhatsApp Business),
     * not a personal number. See REVIEW_NEEDED.md.
     */
    whatsappNumber: "923174100973",
    whatsappDisplay: "+92 317 410 0973",
    whatsappMessage: "Hi Flow Nexa, I'd like to talk about a project.",
    /**
     * Free booking link (e.g. Cal.com free plan or Google Calendar appointment page).
     * While this is a TODO, "Book a call" buttons go to the contact form instead.
     */
    bookingUrl: "TODO_BOOKING_URL",
    /** Expected reply time. Only promise what you can keep. */
    replyTime: "within 24 hours",
  },

  /** Agency social accounts (never personal ones). */
  social: [
    { label: "LinkedIn", href: "TODO_AGENCY_LINKEDIN_URL", icon: "linkedin" },
    { label: "Instagram", href: "TODO_AGENCY_INSTAGRAM_URL", icon: "instagram" },
    { label: "Fiverr", href: "TODO_FIVERR_PROFILE_URL", icon: "fiverr" },
    { label: "Contra", href: "TODO_CONTRA_PROFILE_URL", icon: "link" },
    { label: "PeoplePerHour", href: "TODO_PEOPLEPERHOUR_PROFILE_URL", icon: "link" },
    { label: "Freelancer", href: "TODO_FREELANCER_PROFILE_URL", icon: "link" },
  ] satisfies SocialLink[],

  /**
   * Environment variable NAMES for analytics. Values are read at build time
   * from Netlify → Site configuration → Environment variables.
   */
  analytics: {
    cloudflareTokenEnv: "PUBLIC_CF_BEACON_TOKEN",
    ga4IdEnv: "PUBLIC_GA_ID",
  },

  /** Founding-client offer banner on the home page. Set `enabled: false` to hide it. */
  foundingOffer: {
    enabled: true,
    text: "Founding-client pricing for our first 3 projects.",
    detail: "You pay the starting price; in return we ask for honest feedback we can quote.",
  },

  /** "Starting from" pricing. TODO(owner): confirm every number before launch. */
  pricing: {
    currency: "USD",
    currencySymbol: "$",
    packages: {
      "rag-chatbot": { from: 300, note: "fixed scope", timeline: "1 to 2 weeks" },
      "workflow-automation": { from: 200, note: "per workflow", timeline: "3 to 10 days" },
      "data-insights": { from: 250, note: "fixed scope", timeline: "1 to 2 weeks" },
      "custom-software": { from: 600, note: "quoted after a call", timeline: "" },
    } satisfies Record<ServiceKey, PackagePrice>,
  },

  /** Process steps shown on the home and pricing pages. */
  process: [
    { title: "Free call", body: "15 minutes about the work that slows you down." },
    { title: "Written quote", body: "The plan, the timeline and one fixed price." },
    { title: "We build", body: "You see progress as we go, usually for 1 to 2 weeks." },
    { title: "Handover", body: "You test it, we fix what you find, and everything is yours." },
  ],

  /** Questions. The first four show on the home page, all of them on /pricing/. */
  faq: [
    {
      q: "How much does a project cost?",
      a: "Automations start at $200, dashboards at $250, chatbots at $300 and custom software at $600. After a short call you get a fixed quote in writing.",
    },
    {
      q: "Who owns the code?",
      a: "You do. After the final payment, you receive the source code, workflow files and admin access.",
    },
    {
      q: "How do payments work?",
      a: "Half to book your project, and half at handover after you have reviewed it. If you hire us through Fiverr or Contra, that platform’s payment rules apply.",
    },
    {
      q: "What happens to our data?",
      a: "We use only what the project needs and keep it in your own accounts where possible. It is never used to train public models. We delete our working copies after handover, and we can sign an NDA.",
    },
    {
      q: "How long does it take?",
      a: "Chatbots and automations usually take 1 to 2 weeks. Larger projects get a timeline in the quote.",
    },
    {
      q: "What if the AI gives a wrong answer?",
      a: "We test it before launch, show sources, and send uncertain questions to a person. No AI is right every time, so we agree in advance which decisions stay with your team.",
    },
  ],

  /** Measured results from our own ResearchRAG test. Change only with a new test run. */
  results: {
    items: [
      { value: "88%", label: "of the time it found the right section" },
      { value: "19 of 20", label: "questions with no answer were correctly declined" },
    ],
    source: "Our own test: 60 questions across 50 research papers.",
  },

  /** Tools shown in the moving row on the home page. Only list tools you actually use. */
  tools: ["n8n", "Python", "LangChain", "OpenAI API", "WhatsApp API", "FastAPI", "PostgreSQL", "React", "Electron", "Pandas", "scikit-learn"],

  /** Team. `photo` is a file name in src/assets/team, or null until there is one. */
  team: [
    { name: "Bilal Imran", role: "Founder and AI Engineer", photo: "bilal-imran" },
  ],

  /** CricNexa is off the site for now (see src/pages/_cricnexa.astro). */
  cricnexa: {
    name: "CricNexa",
    status: "In development",
    headline: "Cricket scoring and match analytics for clubs, academies and tournaments.",
    intro:
      "CricNexa is a product we are building at Flow Nexa. The goal is simple: make it easy to score a match ball by ball and turn those scores into useful stats for players, coaches and organisers.",
    plannedFeatures: [
      { title: "Ball-by-ball scoring", body: "A simple scoring screen designed for match-day use." },
      { title: "Player and team stats", body: "Batting, bowling and match summaries built from the scores you enter." },
      { title: "Tournament tools", body: "Fixtures, results and standings for club and academy tournaments." },
    ],
    audience: ["Cricket clubs", "Academies and coaches", "Tournament organisers"],
    disclaimer:
      "There is no launch date yet, and the planned features may change as we test with early users. People on the waitlist hear first.",
  },
} as const;

/** True when a config value is still a placeholder. */
export const isTodo = (value: string | undefined | null): boolean =>
  !value || value.trim().toUpperCase().startsWith("TODO");

export const whatsappUrl = (message: string = site.contact.whatsappMessage) =>
  `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;

/** Booking URL if configured, otherwise the contact form with the call option preselected. */
export const bookingHref = (): string =>
  isTodo(site.contact.bookingUrl) ? "/contact/?topic=call#contact-form" : site.contact.bookingUrl;

/** The one primary call-to-action label used site-wide. */
export const callCta = "Request a free call";

export const formatPrice = (amount: number) =>
  `${site.pricing.currencySymbol}${amount.toLocaleString("en-US")}`;
