import type { ImageMetadata } from "astro";
import chatbots from "@/assets/scenes/chatbots.jpg";
import automation from "@/assets/scenes/automation.jpg";
import vision from "@/assets/scenes/vision.jpg";
import dashboards from "@/assets/scenes/dashboards.jpg";
import software from "@/assets/scenes/software.jpg";
import { formatPrice, site } from "@/config/site";

const price = site.pricing.packages;

export interface Service {
  /** Also the value used by /contact/?topic=<key>. */
  key: string;
  name: string;
  /** Service page, or the contact form when there is no page. */
  href: string;
  photo: ImageMetadata;
  photoAlt: string;
  summary: string;
  price: string;
  time?: string;
  /** What the starting price includes (shown with the price). */
  includes?: string[];
  /** Content of /services/<slug>/. */
  page?: {
    slug: string;
    heading: string;
    intro: string;
    seoTitle: string;
    seoDescription: string;
    lists: { title: string; items: string[] }[];
    notes: { title: string; text: string }[];
    /** Project id in src/content/projects. */
    example?: string;
  };
}

/** Order here is the order on the site. Prices come from src/config/site.ts. */
export const services: Service[] = [
  {
    key: "ai-chatbots",
    name: "AI chatbots",
    href: "/services/ai-chatbots/",
    photo: chatbots,
    photoAlt: "A phone, a brass bell and opened letters on a stone counter at the end of a green conveyor belt",
    summary:
      "Answers customer questions on your website or WhatsApp from your own documents, shows its source, and hands over to a person when it is not sure.",
    price: `From ${formatPrice(price["rag-chatbot"].from)}`,
    time: price["rag-chatbot"].timeline,
    includes: [
      "Trained on up to 50 pages of your FAQs, policies and product information",
      "Website widget or WhatsApp",
      "Answers show their source, and unsure questions go to a person",
    ],
    page: {
      slug: "ai-chatbots",
      heading: "A chatbot that answers from your own documents",
      intro:
        "Your customers ask the same questions every day. We build an assistant that answers them on your website or WhatsApp, day and night.",
      seoTitle: "AI chatbots for websites and WhatsApp, Flow Nexa",
      seoDescription:
        "A chatbot that answers from your own documents, shows its sources and hands hard questions to a person. From $300.",
      lists: [
        {
          title: "What you get",
          items: [
            "Training on up to 50 pages of your FAQs, policies and product information",
            "Answers that show where the information came from",
            "Handoff to a person when the assistant is not sure",
            "An accuracy test before launch",
            "A handover call and a short guide for updating the content",
          ],
        },
      ],
      notes: [
        {
          title: "Good fit",
          text: "You answer the same questions often, and the answers are already written down somewhere.",
        },
        {
          title: "Not a good fit yet",
          text: "Your information changes daily and has no single place where it is kept.",
        },
      ],
      example: "research-rag",
    },
  },
  {
    key: "automation",
    name: "Business automation",
    href: "/services/automation/",
    photo: automation,
    photoAlt: "Three conveyor belts of letters and parcels join into one belt carrying a neat row of boxes",
    summary:
      "Leads, orders, documents and follow-ups move between the tools you already use, without anyone copying and pasting.",
    price: `From ${formatPrice(price["workflow-automation"].from)}`,
    time: price["workflow-automation"].timeline,
    includes: [
      "One workflow, agreed in writing before we build",
      "Built in n8n or Python, whichever fits",
      "AI steps where useful: sort, summarise, extract",
    ],
    page: {
      slug: "automation",
      heading: "Your tools can pass work to each other",
      intro:
        "If someone copies details from one app to another, that job can probably run by itself. We connect your tools with n8n or Python, and add AI where text needs sorting, summarising or reading.",
      seoTitle: "Business automation with n8n and AI, Flow Nexa",
      seoDescription:
        "Move leads, orders and documents between your tools without copying and pasting. From $200 per workflow.",
      lists: [
        {
          title: "What you get",
          items: [
            "One workflow, mapped and agreed in writing first",
            "Alerts when something fails, and a log of every run",
            "The full workflow file, so you can keep or move it",
            "A walkthrough video for your team",
          ],
        },
        {
          title: "Jobs we can automate",
          items: [
            "Save every enquiry to a sheet or CRM and alert the right person",
            "Read invoices or forms and enter the details",
            "Send order updates and follow-up messages",
            "Summarise reports or support messages each morning",
          ],
        },
      ],
      notes: [],
      example: "pr-review-automation",
    },
  },
  {
    key: "computer-vision",
    name: "Computer vision",
    href: "/services/computer-vision/",
    photo: vision,
    photoAlt: "A camera looks down at boxes on a conveyor belt, and a damaged box has been moved to a side belt",
    summary:
      "Counts, checks and reads things in photos and video. We start with a small test on your own images.",
    price: "Price after a small test",
    page: {
      slug: "computer-vision",
      heading: "Software that can see what your team checks by eye",
      intro:
        "Some jobs mean looking at the same kind of picture all day. We build models that count, check or read images and video, and send the result to your system.",
      seoTitle: "Computer vision for business, Flow Nexa",
      seoDescription:
        "Count, check and read images or video. Start with a feasibility test on your own images.",
      lists: [
        {
          title: "What it can do",
          items: [
            "Count products on a shelf, vehicles at a gate or boxes on a pallet",
            "Check for missing parts, damage and wrong labels",
            "Read meters, forms, receipts and number plates",
            "Sort photos into the right category",
          ],
        },
      ],
      notes: [
        {
          title: "We test before you commit",
          text: "Results depend on lighting, camera angle and how many example images you have. So we start with a small paid feasibility test on your own images. You see how accurate it is before you decide on the full build.",
        },
        {
          title: "What we do not build",
          text: "We do not take on projects that identify people by their face.",
        },
      ],
    },
  },
  {
    key: "dashboards",
    name: "Sales dashboards",
    href: "/contact/?topic=dashboards",
    photo: dashboards,
    photoAlt: "Eight stacks of paper on a wooden table, each taller than the last",
    summary:
      "Your sales or operations data in one clear view, with a short forecast where the data supports it.",
    price: `From ${formatPrice(price["data-insights"].from)}`,
    time: price["data-insights"].timeline,
    includes: [
      "Clean-up of one data source",
      "The 5 to 8 numbers that matter to you",
      "A short forecast where the data supports it",
    ],
  },
  {
    key: "custom-software",
    name: "Custom software",
    href: "/contact/?topic=custom-software",
    photo: software,
    photoAlt: "A small machine being built on a workbench, with tools laid out beside it",
    summary:
      "Desktop, web and internal tools built around how you work, including apps that keep running offline.",
    price: `From ${formatPrice(price["custom-software"].from)}`,
  },
];
