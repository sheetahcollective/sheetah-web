# Sheetah website

The first version of the Sheetah website (sheetahcollective.com). It is a preview: nothing is live on the domain, search engines are told not to index it, and no form sends or saves anything yet.

Built with Next.js (App Router), React and plain CSS. No paid services, no API keys and no database are needed to run it.

## Pages

| Page | What it is |
| --- | --- |
| `/` | Home: search, "Have a wander", Ask Sheetah, featured in Michigan, membership, partners |
| `/search?q=…` | Nationwide search on a closed list of woobeing keywords. Shows sample results for now, with Michigan listings kept apart beside them |
| `/listings` | Michigan directory: 341 free, unclaimed listings (name, city, phone, category), each with "Claim this listing" |
| `/partners/claim` | Claim form for a listing (preview) |
| `/ask` | Ask Sheetah: three doors, a few questions, a sample match (preview) |
| `/partners` | Partner plans (free listing, Pro $39, Practice $99, sponsored $149) and the apply form (preview) |
| `/member`, `/member/account`, `/member/welcome` | Member dashboard with sample data, including "Picked for you" (a bundle, "You might like" and a labeled wildcard) and "How was it?" rating prompts |
| `/member/profile` | "What Sheetah knows": every search, save, booking, purchase and rating the picks are based on, with Remove, Clear everything and a learning switch (preview) |
| `/join` | Free sign-up (preview) with a plain-words privacy notice |
| `/cart`, `/checkout` | Cart kept in the visitor's browser; checkout stops at a placeholder until payments switch on |
| `/partner`, `/partner/profile`, `/partner/freebies`, `/partner/account` | Partner dashboard with sample data |
| `/listings/[id]` | One page per Michigan listing, with LocalBusiness data |
| `/blog`, `/blog/[slug]` | The journal: posts from `content/blog`, with byline, reviewer and last-updated lines |
| `/library`, `/library/[topic]`, `/library/[topic]/[slug]` | The woobeing library: one hub page per topic plus short answer pages, from `content/library` |
| `/glossary` | Woobeing words, A to Z (`lib/glossary.ts`) |
| `/llms.txt` | A plain-text guide to Sheetah for AI assistants (live after launch only) |
| `/events`, `/events/archive`, `/events/[id]` | Michigan woobeing events (sample events for now). Each event moves to the archive at 11:59 PM Michigan time on its end date and is never deleted |
| `/events/submit` | Organizers add their calendar, Eventbrite page or one event (preview) |
| `/privacy`, `/terms`, `/accessibility` | Placeholders, need real text before launch |

Products for sale, checkout and payments are left out of this version.

## What is real and what is sample

- **Real:** the keyword list (`lib/keywords.ts`), the Michigan listings (`data/listings.json`), the plans and prices that are decided, the layout and brand.
- **Sample:** search results (`lib/search/sample.ts`, made-up names), the member and partner shown on the dashboards (`lib/sample/`), the Ask Sheetah match.
- **Sample:** bundle experiences and products (`lib/sample/catalog.ts`) and the member's history and picks (`lib/sample/recommend.ts`, simple scoring to be replaced by a real model).
- **Preview forms:** every form shows "nothing was sent" and stores nothing. They get connected (for example to Supabase) in a later version.

## Open decisions

Each one shows on the site as a yellow "[… , to decide]" mark. To settle one, set its `value` in `lib/decisions.ts` and every mark updates.

- Sheetah's cut on sales
- Event limit on the free listing
- Paid member plan (none, $29 a year, or $9.99 a month)
- Reward tier names
- Member discount
- Add-on services menu for partners
- Booking fee at checkout
- Which Michigan listings to show: all 341, or only the 45 checked. Switch with `SHOW_LISTINGS` in `lib/listings.ts` (`"all"` or `"verified"`).

## Bundles, cart, free accounts and ratings (decided Dec 16)

- **Bundles:** every match (Ask Sheetah, and each search) shows one related experience plus 1 to 3 related products. Each has its own Add button, and "Add all as a bundle" adds them together (`components/BundleCard.tsx`, `bundleFor()` in `lib/sample/catalog.ts`).
- **Cart:** kept in the visitor's own browser (`lib/cart.ts`), with the count in the header. Checkout shows a placeholder and asks for no card details; it connects to Stripe once the company and tax ID are set up.
- **Free-account prompts:** under search results, when someone saves a result, and when something goes in the cart (`components/JoinPrompt.tsx`). Each can be closed with "Not now". Members don't see them.
- **Profile that learns:** picks come from searches, saves, bookings, purchases and ratings, with one wildcard labeled as such. Members see and clear all of it on `/member/profile`.
- **Ratings are crystals, never stars.** Use `components/CrystalRating.tsx` everywhere a rating shows and `components/CrystalInput.tsx` to collect one. The crystal drawing lives in one file, `components/CrystalIcon.tsx`; swap in the exact crystal from the App Designs there. `CrystalRating` carries the numbers as `data-rating-value`, `data-rating-count` and `data-best-rating` for review markup.

## SEO, AI answers and voice search

- **Search engines are kept out until launch.** `robots.txt` blocks everything and every page says noindex until `NEXT_PUBLIC_LAUNCHED=true` is set on the live site (see `lib/site.ts`). After launch, dashboards, claim forms and typed-search result pages stay noindex.
- **AI and voice crawlers (after launch):** `app/robots.ts` names each search engine and AI assistant crawler (Google, Bing, Apple/Siri, ChatGPT, Claude, Perplexity, DuckDuckGo) and lets them in, training crawlers included. Remove a name from `ASSISTANTS` to opt one out.
- **Brand facts in one place:** `BRAND` in `lib/site.ts` holds the name, one-line and longer description and profile links. Use the same words on every outside profile (ChatGPT Business Hub, Apple Business, Instagram, TikTok), because assistants trust a business described the same way everywhere.
- **Sitemap:** `/sitemap.xml` lists the public pages, every blog post, every approved library page and every listing page.
- **Titles and descriptions:** each public page sets its own title, description and canonical address (`lib/seo.ts`).
- **Share cards:** Open Graph and Twitter tags on every page, with a share picture built from the brand photo (`app/opengraph-image.tsx`).
- **Structured data (JSON-LD), built in `lib/schema.ts`:**
  - Organization and WebSite (with site search) on every page.
  - LocalBusiness on each listing page (HealthAndBeautyBusiness for massage and spas). Featured partners can add website, profiles, hours, price range and crystal ratings through `localBusiness(listing, details)`.
  - Review and AggregateRating from crystal ratings (1 to 5 crystals). Only on partner listings, events and products, never on Sheetah itself.
  - Event and Product builders for when events and products go on the site.
  - FAQPage from the visible FAQ blocks (`components/Faq.tsx`, answers in `lib/faqs.ts`) and from a post's "Frequently asked questions" section.
  - Article, BreadcrumbList and a speakable WebPage on library pages. The short answer has the class `answer`, which marks it as the part to read aloud.
  - DefinedTermSet on the glossary.
- **Answer-style pages:** a library page opens with the question as its title and a 40 to 60 word answer that stands alone, then the longer explanation, then sources.
- **Address:** canonical links use `NEXT_PUBLIC_SITE_URL` if set, then the Vercel project's main address, then https://sheetahcollective.com.
- **Speed:** every page except search, the directory filter and the claim form is built ahead of time as static HTML; images go through Next's image optimizer.

## The woobeing library

Each topic is a folder in `content/library` with a `_hub.md` file and one Markdown file per question. `lib/library.ts` explains the front matter. Rules for every page:

- **Drafts until approved:** a page is a draft until Mary sets `reviewed: true`. Drafts show a banner and stay out of search engines, the sitemap and `/llms.txt`. The glossary works the same way with `GLOSSARY_REVIEWED` in `lib/glossary.ts`.
- **Who wrote it:** `author` and `reviewedBy` are ids from `lib/authors.ts`. Add a practitioner reviewer only after they've agreed in writing to be named. Mary's bio comes from her founder bio task.
- **Health wording:** describe what a practice is and what people say it's like. Never say it cures, treats or prevents anything, and say it can complement medical or mental health care but doesn't replace it.
- **Sources:** end every page with a "Sources" section. Market figures we can cite are checked in the shared notes (`sheetah/verified-stats.md`).
- **Refresh:** change `updated` only when the page really changes.

## Blog posts

Add a Markdown file to `content/blog`. The file name becomes the address. `content/blog/_example.md` shows the layout, including the FAQ section. Posts in The Woo Woo's layout (a `# Title` line, then `**Meta Description:**` and `**Target Keywords:**` lines) work as they are. Put `draft: true` in a post's front matter to hide it on the live site.

## Michigan events

`data/events.json` holds every event the site shows, past and upcoming. A free GitHub Actions job (`.github/workflows/daily-events.yml`) runs `npm run update-events` every night just after midnight Michigan time, adds new events, updates changed ones and commits the file, and Vercel redeploys from that commit.

- **Sources, all with the organizer's OK:** calendar feeds (iCal links from Google, Apple, Outlook, Square, Wix or WordPress), Eventbrite organizer pages through Eventbrite's API, and the submit form. Sites whose terms forbid automated collection are never scraped. Ticketmaster, Meetup (paid API) and Facebook are left out.
- **Adding a source:** once an organizer agrees in writing, add them to `data/event-sources.json` with `consent.date`. A source with no consent date is skipped.
- **Eventbrite:** needs a free private token saved as the GitHub Actions secret `EVENTBRITE_TOKEN`. Without it, Eventbrite sources are skipped. Every Eventbrite event links straight to its Eventbrite page, and the site says it isn't run by Eventbrite.
- **Filter:** only events that match the closed woobeing keyword list, in Michigan or online, within 180 days. Clinical events and organizer summaries that make health claims are left out.
- **Duplicates:** the same title, Michigan date and city count as one event. The form beats Eventbrite, which beats a calendar feed.
- **Archive:** worked out from the clock, not by the job, so an event moves to the archive at exactly 11:59 PM Michigan time on its end date. Archived events are never changed or deleted, except when an organizer withdraws consent.
- **Labels:** sponsored and featured events are labeled, and their ticket links are marked as paid. The Eventbrite affiliate link for organizers lives in `lib/affiliate.ts` and stays empty until the affiliate program approves Sheetah.
- **Optional:** a `VERCEL_DEPLOY_HOOK` secret makes the job ask Vercel to redeploy, in case the commit alone doesn't.

```
npm run update-events -- --dry-run
```

## Live search

`lib/search/provider.ts` is the one place search results come from. It returns sample results until `SEARCH_PROVIDER` and `SEARCH_PROVIDER_API_KEY` are set on the server. The recommended provider is Brave Search API; adding it means writing one adapter in that file. Keys stay on the server and never reach the browser.

## Michigan listings

`data/listings.json` is generated from the public-safe CSV. Only four columns are ever kept: name, city, phone and category (plus an optional `verified` yes/no). Rows marked Excluded are skipped. Never import contact names, priority, sales notes or any other column.

```
npm run import-listings -- path/to/public-listings.csv
```

## Photos and icons (decided Dec 17)

- **Photos** go on anything people would visit, book or buy: events, places, products, collections. Free Pexels photos only, credited in `public/img/CREDITS.md`, chosen in `lib/images.ts` and shown with `components/Pic.tsx`.
- **Icons** (the thin moon, sun, waves, star, eye and leaf in `components/Art.tsx`) sit as a small corner mark on top of a tile's photo, never in place of it.
- **Icons alone** only where there is no room for a photo: category chips, the menu, empty states, and crystal icons for ratings.
- Directory pages for real businesses say their photo is a stock photo until the business adds its own. "Found on the web" picks stay without photos because nobody has checked those businesses.
- Photos load through the site's own image service (Next.js on Vercel), then straight from Pexels, then the matching illustration, so a spot is never blank.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Put up a free preview on Vercel

1. In Vercel, choose **Add New → Project** and import `sheetah-web`.
2. Keep the Hobby (free) plan and the default settings. No environment variables are needed, and leave `NEXT_PUBLIC_LAUNCHED` unset so the preview stays out of search.
3. Deploy. Vercel gives a `*.vercel.app` address.

Don't add the sheetahcollective.com domain until launch.

## Before launch

- Settle the open decisions above.
- Real text for privacy, terms and accessibility.
- Connect a search provider (paid) and the forms.
- Connect sign-in and accounts, and Stripe for checkout (after the company's tax ID).
- Have the privacy notice on `/join` and the privacy policy checked, and run the developer privacy review for the learning profile.
- Set `NEXT_PUBLIC_LAUNCHED=true` on the live site only, so search engines can index it.
- Add the social profile links to `BRAND.profiles` in `lib/site.ts`.
- Mary approves the library drafts and glossary (`reviewed: true`, `GLOSSARY_REVIEWED = true`).
- The privacy policy also covers the yearly State of Woobeing report: only grouped, anonymous figures (such as top searches and most-booked practices), never anyone's own searches, and survey answers only from people who opt in.
