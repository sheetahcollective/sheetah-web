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
| `/blog`, `/blog/[slug]` | The journal: posts from `content/blog` |
| `/privacy`, `/terms`, `/accessibility` | Placeholders, need real text before launch |

Events, products, checkout and payments are left out of this version.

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

## SEO and AI answers

- **Search engines are kept out until launch.** `robots.txt` blocks everything and every page says noindex until `NEXT_PUBLIC_LAUNCHED=true` is set on the live site (see `lib/site.ts`). After launch, dashboards, claim forms and typed-search result pages stay noindex.
- **Sitemap:** `/sitemap.xml` lists the public pages, every blog post and every listing page.
- **Titles and descriptions:** each public page sets its own title, description and canonical address (`lib/seo.ts`).
- **Share cards:** Open Graph and Twitter tags on every page, with a share picture built from the brand photo (`app/opengraph-image.tsx`).
- **Structured data (JSON-LD):** Organization and WebSite (with site search) on every page, LocalBusiness on each listing page, and Article plus BreadcrumbList on each blog post. A post's "Frequently asked questions" section becomes FAQPage data automatically.
- **Address:** canonical links use `NEXT_PUBLIC_SITE_URL` if set, then the Vercel project's main address, then https://sheetahcollective.com.
- **Speed:** every page except search, the directory filter and the claim form is built ahead of time as static HTML; images go through Next's image optimizer.

## Blog posts

Add a Markdown file to `content/blog`. The file name becomes the address. `content/blog/_example.md` shows the layout, including the FAQ section. Posts in The Woo Woo's layout (a `# Title` line, then `**Meta Description:**` and `**Target Keywords:**` lines) work as they are. Put `draft: true` in a post's front matter to hide it on the live site.

## Live search

`lib/search/provider.ts` is the one place search results come from. It returns sample results until `SEARCH_PROVIDER` and `SEARCH_PROVIDER_API_KEY` are set on the server. The recommended provider is Brave Search API; adding it means writing one adapter in that file. Keys stay on the server and never reach the browser.

## Michigan listings

`data/listings.json` is generated from the public-safe CSV. Only four columns are ever kept: name, city, phone and category (plus an optional `verified` yes/no). Rows marked Excluded are skipped. Never import contact names, priority, sales notes or any other column.

```
npm run import-listings -- path/to/public-listings.csv
```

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
- Add the social profile links to `ORGANIZATION.sameAs` in `lib/site.ts`.
