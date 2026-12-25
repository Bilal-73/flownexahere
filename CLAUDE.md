# FlowNexa website: handoff notes

Source for **https://flownexahere.live**, the site of Flow Nexa (AI engineering agency, Bilal Imran).
Claude reads this file automatically at the start of every session in this folder. Keep it up to date.

Last updated: 2026-12-25. The redesign (PR 6) was merged into `main` on this date. The last commit of the old design is `ede3b01`.

## 1. Set up on a new laptop

1. Install **Git**, **Node.js 22.12+** and **Claude Desktop**. Optional: **GitHub CLI** (`winget install --id GitHub.cli`, then `gh auth login`) so Claude can open PRs itself.
2. Clone and install:
   ```bash
   git clone https://github.com/Bilal-73/flownexahere.git
   cd flownexahere
   npm ci
   ```
3. Set your git identity once: `git config --global user.name "Bilal Imran"` and `git config --global user.email ...`.
4. In Claude Desktop → Code tab, open the `flownexahere` folder. `.claude/launch.json` defines a preview server called **dev** (`npm run dev`, port 4321), so Claude can open the site in its browser pane.
5. To get every branch locally: `git fetch --all` then `git switch <branch>` (or ask Claude to "get all remote branches in local").

If `astro` is "not recognized", dependencies aren't installed: run `npm ci`.

## 2. How the owner likes to work

- **Branch first, review, then go live.** Do changes on a new branch, let the owner check them at http://localhost:4321, and only then merge into `main` and push. Pushing `main` deploys the live site (Netlify builds `main` automatically).
- **Ask before pushing** anything the owner hasn't approved. "Commit and push to the PR" means push the feature branch only; "merge and push" means merge into `main` and push.
- **Honesty rules for content:** projects are `type: demo` unless the owner confirms paid client work. Never invent metrics; results are written as "designed to…" unless real numbers exist (ResearchRAG's numbers are from a real eval run). No client names, personal phone numbers or emails.
- **TODO convention:** any value starting with `TODO` (in `src/config/site.ts` or project files) is hidden in production and shown with a yellow TODO badge in `npm run dev`. That's why local shows things the live site doesn't. Every open item is listed in `REVIEW_NEEDED.md`.
- Always run `npm run build` (type-check + build) before committing; it must show 0 errors and 0 warnings.
- End commit messages with `Co-Authored-By: Claude <noreply@anthropic.com>` (or the attribution your Claude session gives you).

## 3. Stack and key files

Astro (static) + TypeScript + Tailwind v4, hosted on Netlify. Scripts: `npm run dev`, `npm run build`, `npm run preview`, `npm run new:project`.

| What | Where |
| --- | --- |
| Contact, socials, FAQ, team, test results | `src/config/site.ts` |
| Services: photos, copy, service pages | `src/config/services.ts` |
| Projects / case studies (one `.md` each) | `src/content/projects/` (guide: `docs/ADDING_A_PROJECT.md`) |
| Project fields (schema) | `src/content.config.ts` |
| Project helpers (`getListedProjects`, labels) | `src/lib/projects.ts` |
| Page sections (home order: opening, What we build, Pick your business, Built by us, first call to handover, team, tools strip, Questions, contact) | `src/components/sections/` |
| "Pick your business" examples | `src/config/uses.ts` |
| Plain-words story of each project (work cards and top of its page) | `src/config/stories.ts` |
| Small live demos of the projects | `src/components/ProjectDemo.astro` (plays through `src/scripts/live.ts`) |
| Service pages | `src/pages/services/[service].astro` |
| Room photos and opening still | `src/assets/scenes/` |
| Opening video | `public/video/opening-1080.mp4` (phones: `opening-720.mp4`), loading screen `src/components/Loader.astro` (Blender scene: `design/visuals/evening_scene.py`, settings SUN=1.8 FILL=150 ARCH=330 EV=.5) |
| Colours, type sizes, buttons | `src/styles/global.css` (brand source: `brand/`) |
| Team photos | `src/assets/team/` (`bilal-imran.jpg`, `abdullah-khan.jpg`; names and roles in `site.ts`) |
| SEO meta tags (title, description, OG, author, published date) | `src/components/Seo.astro` |
| Video player (YouTube, Vimeo, Loom; click-to-load) | `src/components/VideoEmbed.astro` |
| Redirects, headers, build | `netlify.toml` |
| Open owner tasks | `REVIEW_NEEDED.md` |

### Project frontmatter cheat sheet

- `order`: lower shows first. The home page and `/work` show every listed project.
- `listed: false`: hidden from `/work`, home and products, but the file and its page (if any) stay. Use this instead of deleting.
- `status: draft`: hidden in production entirely. `caseStudy: false`: card only, no page.
- `shortTitle` / `brief`: name and one plain sentence for the work list.
- `type: product`: not shown on the site at the moment.
- `links.video`: YouTube, Vimeo or Loom URL, shown as "Video walkthrough". `links.demo` / `links.repo` add buttons.
- `date`: becomes `article:published_time` in the page's meta tags.
- `cover` / `gallery`: images in `src/assets/projects/<slug>/`. Without a cover, no image is shown.

### Team photos

Photos sit side by side with a gap and the name below. Each file is pre-cropped to 780 x 975 with the head centred, the eyes at y = 433 and the head about 560 px tall, so all faces line up. Replace by saving over the same filename (jpg/jpeg/png).

## 3b. The redesign (December 2026)

One idea on every page: messy papers go in on a green conveyor belt, finished work comes out. All photos show the same room.
Colours: white, sage `#E9F0ED`, navy `#050F14`, deep green `#047857`. Font: Figtree. No dark mode.
The owner asked (December 2026) for the feel of systemsltd.com: dark full-screen opening, picture-led cards, richer and more alive. Movement is welcome when it shows something (AI working, a card opening, a number counting). Avoid gradients, neon, small labels above headings, icons in circles, and text that fades in only for decoration. The owner wants to keep the services hover, the engineer near the top and the test results.
The owner checks at 1910 × 828: each main section must make sense inside one screen of that size.
The owner likes the dark opening, live demos inside each project card, and the animated "first call to handover" belt. **No prices and no delivery times ("1 to 2 weeks") anywhere on the site.** `/pricing/` still works but is not linked from the menu or footer (owner's choice). The work section is called "Built by us" (address stays `/work/`); the home page shows the first three projects in `stories.ts`. Keep text short. Never put text over a busy part of a photo (window, wall edge). No visible Pause button on the opening video; clicking the picture pauses it, and it stays still for people who ask for less motion.
Loading screen (home page only, once per visit): the logo fills with green while the video downloads, opens after 5 seconds at most. To see it again, open a new tab.
Team title on `/about/` is "Co-founding Partners" (Bilal CEO, Abdullah COO, both AI Engineer). The Services list in the menu has names only, no pictures.
PosNexa, Nizam and CricNexa are off the site for now: their files stay (`status: draft`, `src/pages/_cricnexa.astro`) and `netlify.toml` sends their addresses to the home page.

## 4. What's live now (the redesign)

`/work/` in order: **ResearchRAG** (case study + Loom video), **AI PR Reviewer** (n8n + Azure DevOps + Teams), **Resume screener**, **MediTranscribe**, **NeuroSymbolic VQA**. The first three are also on the home page.

Off the site, files kept: PosNexa, Nizam, CricNexa (their addresses go to the home page).

Hidden with `listed: false`: AIPHA, Ticket Automation, AuditX, LeadScraper, Clinify, Fashion Stylist, and the draft placeholders (rag-chatbot-business, n8n-lead-capture, document-extractor, sales-insights-dashboard).

## 5. Branches

All branches are pushed to GitHub; nothing exists only on the old laptop.

| Branch | Status |
| --- | --- |
| `main` | Live site. |
| `feature/flow-nexa-brand` | The redesign. Merged into `main` with PR 6. |
| `feature/projects-refresh` | Merged into `main`. Safe to delete. |
| `feature/ijtaba-photo`, `feature/team-photo-crop` | Merged into `main`. Safe to delete. |
| `impeccable-claude-skill`, `claude/wizardly-fermi-37b3kk`, `Fixture/UI` | Old; everything is already in `main`. Safe to delete. |
| `claude/flownexahere-astro-migration-26qgl1` | Its last commit (ProNexa/PosNexa copy) was copied into `main` by hand, so Git still shows 1 unmerged commit. Nothing is lost. Safe to delete. |
| `feature/free-tools` | **Not merged. Real unfinished work:** a `/tools/` hub, a browser-only AI ROI Calculator at `/tools/roi-calculator/`, a "Free tools" home section, nav/footer links and share images (6 commits). It is 7 commits behind `main`; merge `main` into it before reviewing. |

## 6. Open tasks (next steps)

1. **Walkthrough videos on YouTube.** The owner is recording with OBS Studio and uploading as Unlisted (not "made for kids", embedding allowed). One per listed item: ResearchRAG (re-record), MediTranscribe, NeuroSymbolic VQA, Resume Classification, PR Reviewer, PosNexa, Nizam (+ CricNexa if ready). Put each `https://youtu.be/...` link in that project's `links.video`. Keep videos 2–4 minutes; use sample data only.
2. **ResearchRAG video is on Loom** (`links.video` in `research-rag.md`). The owner's Loom trial may end and longer videos could stop playing. Replace with YouTube.
3. **Screenshots** for PosNexa, Nizam and CricNexa (owner will supply) → `cover` / `gallery`. ResearchRAG also needs a cover screenshot of its frontend.
4. **Turn cards into case studies** for MediTranscribe and NeuroSymbolic VQA when the owner shares details.
5. **Confirm** the AI PR Reviewer (built on the owner's work Azure DevOps) is fine to show; no org or repo names are on the site.
6. **Review `feature/free-tools`** and decide whether to ship it.
7. Everything else (booking URL, social links, pricing, credentials, launch tasks) is in `REVIEW_NEEDED.md`.

## 7. Source material that lives outside this repo (old laptop only)

Copy these to the new laptop if you need them again:

- `D:\ResearchRAG` (backend, README, eval results in `data/eval/`) and `D:\research-rag-frontend`
- `D:\Presentations\research-rag-langchain.html`: ResearchRAG slide deck (the case study was written from it)
- `D:\Bilal\PR Teams Notification.json`: n8n export of the PR review workflow (older version, without the auto-fix branch)
- `D:\ProNexa`, `D:\POS_System`, `D:\CricketScorecardApp`: product source code, useful for screenshots and details

## 8. Gotchas

- `brand/` and `design/` (brand kit, drafts, Blender files, Gemini originals) are on the owner's computer only. The GitHub repo is public, so they are not committed. The site does not need them to build.
- Every pull request gets a temporary Netlify address: `https://deploy-preview-<number>--flownexahere.netlify.app`.
- Windows: git prints "LF will be replaced by CRLF" warnings. They're harmless.
- `gh` may not be installed. Without it, open PRs at `https://github.com/Bilal-73/flownexahere/compare/main...<branch>?expand=1`.
- The browser pane can't sign in to GitHub for you; the owner does that.
- The dev server shows drafts and TODO badges; check the real output with `npm run build` and look in `dist/`.
