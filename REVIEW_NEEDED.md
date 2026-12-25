# Review needed (owner checklist)

Everything below is a placeholder, an assumption, or migrated content whose label needs your confirmation. Nothing here was invented as fact; where a value was needed to make the page work, it is marked so you can replace it.

Files to edit: `src/config/site.ts` (config), `src/content/projects/*.md` (projects), `src/config/services.ts` (services).

## 1. Placeholders in `src/config/site.ts`

Links with a `TODO` value are **hidden in production** and shown with a yellow TODO tag in `npm run dev`.

| Key | Current value | What to do |
| --- | --- | --- |
| `contact.bookingUrl` | `TODO_BOOKING_URL` | Add a free booking link (Cal.com free plan, Calendly free, or a Google Calendar appointment page). Until then, "Book a free call" buttons open the contact form with "Free 15-min call" preselected. |
| `contact.whatsappNumber` | `923174100973` | Carried over from the old site's footer. It is also the number listed as the founder's personal phone on the old Team page. Confirm it is the agency WhatsApp, or replace it with a WhatsApp Business number. |
| `social[LinkedIn]` | `TODO_AGENCY_LINKEDIN_URL` | Agency LinkedIn page URL (not personal). |
| `social[Instagram]` | `TODO_AGENCY_INSTAGRAM_URL` | Agency Instagram URL. |
| `social[Fiverr]` | `TODO_FIVERR_PROFILE_URL` | Fiverr profile, or delete the line. |
| `social[Contra]` | `TODO_CONTRA_PROFILE_URL` | Contra profile, or delete the line. |
| `social[PeoplePerHour]` | `TODO_PEOPLEPERHOUR_PROFILE_URL` | PeoplePerHour profile, or delete the line. |
| `social[Freelancer]` | `TODO_FREELANCER_PROFILE_URL` | Freelancer profile, or delete the line. |

## 1b. Open questions from the December 2026 redesign

- Are the starting prices right ($300, $200, $250, $600)?
- May the AI PR Reviewer screenshots stay public? The workflow picture is on the home and work pages, and the screenshots are on its case study page.
- Is the rule "We do not take on projects that identify people by their face" yours?
- Which email should show? Now `flownexahere@gmail.com`.
- Left out because the information is missing: free support period after handover, monthly running costs, computer vision demo, accuracy of the resume screener, short bios and profile links.
- PosNexa, Nizam and CricNexa are off the site. Their files stay, and their addresses go to the home page (`netlify.toml`).

## 2. Business decisions to confirm (shown on the site)

| Item | Where | Current text / value |
| --- | --- | --- |
| **Pricing** (placeholder numbers) | `pricing.packages` | RAG Chatbot from $300 (1–2 weeks) · Workflow Automation from $200 per workflow (3–10 days) · Data & AI Insights from $250 (1–2 weeks) · Custom Software from $600 (from 3 weeks). Currency USD. |
| Package scope | `src/config/services.ts` | e.g. "Trained on up to 50 pages", "The 5 to 8 numbers that matter to you". Adjust to what you actually include. |
| Founding-client banner | `foundingOffer` | Enabled: "Taking 3 projects this month at founding-client pricing." Turn off (`enabled: false`) when it's no longer true. |
| Deposit policy | `faq` | "50% deposit, 50% at handover; platform orders follow the platform's protection." |
| Data policy | `faq` | "Keep data in your accounts where possible, never train public models on it, delete working copies after handover, happy to sign an NDA." |
| Code ownership | `faq` | "You own the code, workflow exports and admin access on final payment." |
| Process timelines | `process` | "usually for 1 to 2 weeks". |
| Reply time | `contact.replyTime` | "within 24 hours" (carried over from the old site). |
| Privacy retention | `src/pages/privacy.astro` | Enquiries deleted after 12 months if no project; waitlist emails deleted at launch or on request. |

## 3. Migrated projects: confirm type and status

None of the old copy names a client (the "Client Challenge" sections describe generic industry problems), so per the honesty rule **all are `type: demo`, `status: demo`**. If any was real paid client work you're allowed to show, change `type: client` (and consider adding what the client agreed you can say).

| Project | File | Type / status now | Notes |
| --- | --- | --- | --- |
| PosNexa: AI POS System (was SalesMint) | `posnexa.md` | product / in-development | Keyboard-friendly Electron desktop POS (confirmed). Past MVP, not live yet. Switch `status: live` when it is in use. `/work/salesmint` redirects here. |
| Clinify: Clinic Workflow Automation | `clinify.md` | demo / demo | `tech: [n8n]` taken from the old card tag "Automation / n8n". |
| Ticket Automation | `ticket-automation.md` | demo / demo | Old copy said "n8n-style"; written here as n8n. Confirm. |
| AI Resume Classification & Details Extraction | `resume-screener.md` | demo / demo | |
| AIPHA: AI Fitness Assistant | `aipha.md` | demo / demo | Added the line "general wellness information, not medical advice". |
| AI-Based Virtual Fashion Stylist | `fashion-stylist.md` | demo / demo | |
| NeuroSymbolic VQA | `neurosymbolic-vqa.md` | demo / demo, card only | No images, no case study on the old site. |
| MediTranscribe | `meditranscribe.md` | demo / demo, card only | No images, no case study. |
| AuditX | `auditx.md` | demo / demo, card only | No images, no case study. |
| CricNexa | `cricnexa.md` | product / in-development | Links to /cricnexa. |
| Nizam by FlowNexa (was ProNexa) | `nizam.md` | product / in-development | Full page written from the owner's README (encrypted offline-first Android organiser). Past MVP, not live yet. Add screenshots as `cover`/`gallery` and a Play Store link (`links.demo`) when available. |

### Projects refresh (Oct 2026, order changed again in Dec 2026)

The /work list and home page now show, in this order: ResearchRAG, AI PR Reviewer, Resume screener, MediTranscribe, NeuroSymbolic VQA. The products are off the site for now.

Projects with `listed: false` are kept out of every listing but their files (and case-study pages, if any) still exist: AIPHA, Ticket Automation, AuditX, LeadScraper, Clinify, Fashion Stylist and the drafts in section 4. Set `listed: true` to bring one back.

| To do | File |
| --- | --- |
| **Screenshots for PosNexa, Nizam and CricNexa** (owner will supply): add as `cover` / `gallery` | `posnexa.md`, `nizam.md`, `cricnexa.md` |
| ResearchRAG cover: screenshot of the frontend chat + inspector | `research-rag.md` |
| ResearchRAG numbers come from the 2026-10-03 eval run (60 questions, 50 papers). Update if you rerun on a bigger corpus. | `research-rag.md` |
| AI PR Reviewer: built on Azure DevOps + Teams. Confirm it's fine to show (no org or repo names are on the site). | `pr-review-automation.md` |
| MediTranscribe, NeuroSymbolic VQA: still card-only. Share details or screenshots to turn them into case studies. | |

No dates, demo links, repos or videos existed for any project. Add `date`, `links.demo`, `links.repo` or `links.video` where you have them.

The old "Impact" bullets were rewritten as "designed to…" because no measured results were given. Replace them with real numbers only if you have them.

## 4. Draft case studies (hidden until you publish)

Each has `status: draft`, `listed: false` and TODO sections. They are not in any listing; the pages exist in `npm run dev` only.

| Draft | File |
| --- | --- |
| a. RAG chatbot for a business (likely superseded by ResearchRAG) | `rag-chatbot-business.md` |
| b. n8n lead-capture automation | `n8n-lead-capture.md` |
| c. Document extractor (PDF → JSON → Sheet) | `document-extractor.md` |
| d. Sales insights & forecasting dashboard (demo data) | `sales-insights-dashboard.md` |

## 5. Missing assets

| Asset | Status |
| --- | --- |
| Logo | New Flow Nexa logo from `brand/logo/svg`. |
| Default share image | Built from the opening scene and headline (`src/pages/og/default.png.ts`). |
| Per-project OG images | Generated from title + cover. |
| Covers for projects | Projects without a cover show text only. Add `cover` images when available. |
| Second team member | Hidden for now at the owner's request (December 2026). To add someone: a line in `team` in `site.ts` and a 4:5 photo in `src/assets/team/`. |

## 6. Launch tasks (Netlify / DNS)

- [ ] Netlify → Forms → enable detection, then add an email notification to `flownexahere@gmail.com` (see README).
- [ ] Set `PUBLIC_CF_BEACON_TOKEN` (Cloudflare Web Analytics) in Netlify env vars and redeploy.
- [ ] (Optional) Set `PUBLIC_GA_ID` for GA4.
- [ ] Merge this branch into `main` (or set it as the production branch) and confirm the deploy.
- [ ] Check old links redirect: `/portfolio`, `/portfolio/salesmint` (→ home page), `/team`.
- [ ] If the old Netlify Function env vars (`GMAIL_USER`, `GMAIL_PASSWORD`, `RESEND_API_KEY`) are set in Netlify, delete them: the function no longer exists. **Revoke that Gmail app password** in your Google account.
- [ ] Submit `https://flownexahere.live/sitemap-index.xml` in Google Search Console (free).
- [ ] Update the portfolio link on Fiverr, Freelancer, PeoplePerHour, Contra and LinkedIn, and test the preview card (LinkedIn Post Inspector).
