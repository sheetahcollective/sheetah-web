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
| `/member`, `/member/account`, `/member/welcome` | Member dashboard with sample data |
| `/partner`, `/partner/profile`, `/partner/freebies`, `/partner/account` | Partner dashboard with sample data |
| `/privacy`, `/terms`, `/accessibility` | Placeholders, need real text before launch |

Events, products, checkout and payments are left out of this version.

## What is real and what is sample

- **Real:** the keyword list (`lib/keywords.ts`), the Michigan listings (`data/listings.json`), the plans and prices that are decided, the layout and brand.
- **Sample:** search results (`lib/search/sample.ts`, made-up names), the member and partner shown on the dashboards (`lib/sample/`), the Ask Sheetah match.
- **Preview forms:** every form shows "nothing was sent" and stores nothing. They get connected (for example to Supabase) in a later version.

## Open decisions

Each one shows on the site as a yellow "[… , to decide]" mark. To settle one, set its `value` in `lib/decisions.ts` and every mark updates.

- Sheetah's cut on sales
- Event limit on the free listing
- Paid member plan (none, $29 a year, or $9.99 a month)
- Reward tier names
- Member discount
- Add-on services menu for partners
- Which Michigan listings to show: all 341, or only the 45 checked. Switch with `SHOW_LISTINGS` in `lib/listings.ts` (`"all"` or `"verified"`).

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
2. Keep the Hobby (free) plan and the default settings. No environment variables are needed.
3. Deploy. Vercel gives a `*.vercel.app` address.

Don't add the sheetahcollective.com domain until launch.

## Before launch

- Settle the open decisions above.
- Real text for privacy, terms and accessibility.
- Connect a search provider (paid) and the forms.
- Remove `robots: { index: false }` in `app/layout.tsx`.
