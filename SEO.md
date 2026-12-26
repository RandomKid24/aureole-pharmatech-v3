# SEO record: aureolepharmatech.com

Built from the git history (213 commits, January to December 2026; SEO-related commit messages reviewed, not every diff), `CHANGELOG.md` and the work of 26 December 2026.

## 1. What was done, how and why

### Web addresses and crawling

| What | How | Why | Commit |
|---|---|---|---|
| Readable URLs | `slugify()` in `utils/urlUtils.ts` | `/products/bod-incubator` tells people and Google what the page is | `1cc4671` |
| Sitemap and robots.txt | `scripts/generate-sitemap.js`, `public/robots.txt` | Search engines find every page | `dadac20`, `f2cc984` |
| Sitemap follows the product list | Only products in `data/products/catalog.ts` | No hidden pages in the sitemap | `1d2f2c0` |
| Staff vCards out of search | Removed from sitemap, `noindex` | They are not sales pages | `9f8fe50`, `31d3f4b` |
| AI crawlers allowed | Named in `robots.txt`, `public/llms.txt`, `public/content.md` | AI assistants can read correct facts | `31d3f4b` |
| Real 404 page | `dist/404.html`, catch-all rewrite removed | Unknown addresses no longer look like real pages | `73cffa5` |
| One host (`www`) | Redirect in `vercel.json` | One version of each page | `1d2f2c0` |
| Old page redirects | `vercel.json` | Visitors and ranking move to the new page | `ca12680`, `1d2f2c0` |
| 114 broken old links fixed | Permanent redirects for old-website addresses | They showed "page not found", some still in search results | `a79fcb3` |

### Page content Google reads

| What | How | Why | Commit |
|---|---|---|---|
| Prerendered pages | `scripts/prerender.entry.ts` writes HTML for every route | The site is React; bots without JavaScript saw nothing | `1d2f2c0` |
| One place for titles and descriptions | `data/pageSeo.ts`, `data/seoMetadata.ts` | Consistent, no duplicates | `eb80924`, `1d2f2c0` |
| Short titles (60 characters or fewer) | Rewritten | Google cuts long titles | `9f8fe50`, `c763936`, `a3e1177` |
| Descriptions of 135 to 158 characters | Real specs and a call to action | Better clicks from search results | `19e268b`, `66d4fe7` |
| Export wording | "Made in Nashik, sold in India, exported to 15+ countries" | Buyers abroad are relevant too | `2ea25cb`, `17dd5db` |
| City pages (88) | Product and city pages with the same sections as the product page | Searches such as "... in Pune" | `b5de7dd`, `9f8fe50` |
| Text for thin company pages | `data/prerenderDetails.ts` | Too little text to rank | `31d3f4b` |
| Comparison guide | `/guides/stability-chamber-vs-humidity-chamber-vs-bod-incubator/` | Answers a question buyers ask | `2d54a91` |
| Related product links | `data/relatedProducts.ts` | Helps visitors and crawlers move between products | `8729387` |
| Questions and answers | `data/directAnswers.ts` with FAQ markup | Direct answers for search and AI | `1d2f2c0`, `895a6d2` |
| Product photos in prerendered HTML | `imgHtml()` in the prerender script | Images can be found without JavaScript | `a79fcb3` |
| Stability Chamber page switched on | Added to `catalog.ts` | It is sold and had no page of its own | `a79fcb3` |
| Honest claims | 21 CFR Part 11 "supports requirements"; no invented specs; `BUSINESS_FACTS.md` | Trust and accuracy | `1d2f2c0` |

### Structured data and sharing

| What | Why | Commit |
|---|---|---|
| Canonical and Open Graph tags | One address per page, good link previews | `58ca518`, `1d2f2c0` |
| Organization, Person, WebSite, Product, Breadcrumb, FAQ and Service schema | Google understands the company and products | `58ca518`, `1d2f2c0`, `31d3f4b` |
| Google site verification and Analytics | Measure traffic | `f7b5c80` |

### Speed, images and trust

| What | Why | Commit |
|---|---|---|
| Lazy loading and skeletons | Faster first view | `a10d027` |
| WebP images, 2400px limit, smaller videos (`npm run optimize`) | Deployed size cut about 35% | `8dbf623` |
| Image file names and alt text fixed | Image search and accessibility | `2d54a91`, `8c83ecb` |
| Tailwind built at build time, fonts self-hosted | Fewer outside requests | `9f8fe50`, `45a88a6` |
| Security headers, cookie consent, privacy page | Trust and privacy | `9f8fe50`, `45a88a6`, `1d2f2c0` |

### Enquiries

- Events in Google Analytics: `generate_lead`, `click_phone`, `click_email`, `hero_quote_click`. Only visitors who accept cookies are counted.
- Phone box now accepts spaces, dashes and `+91` (`utils/phone.ts`, `a79fcb3`). Before, those showed "Invalid phone".

## 2. Still open

Known, decided not to do for now:
- Home "Get a quote" button stops above the form at phone width. Cause: `section { content-visibility: auto }` in `index.css`.
- The four product list pages have little text and no quote button.
- No call button or phone number at the top on mobile.
- Other products stay switched off (see `PRODUCT_LIST_STATUS.md`).

To do (people):
- Google Search Console: submit `sitemap.xml`, check "Security issues" (old address records include casino spam pages).
- IndiaMART: add stability chambers.
- Real photo for the stability chamber (current one says "Humidity Chamber").
- Count enquiries for 30 days, by source.
- Check that `aureoleproequip.com` opens.

Not measured: rankings from India, page speed, backlinks, Google Business Profile.

## 3. Universal prompt for another website

Copy everything in the block into Claude Code, opened in that website's folder.

```text
Audit this website for SEO and for getting more enquiries. Research first, change nothing
until I approve. Explain in simple English.

CHECK (on the live site and in the code)
1. Old links: list old addresses (web archive, search results, old sitemap) and find which
   return 404.
2. Pages: titles, descriptions, H1, canonical, social tags, structured data, duplicates,
   very short pages.
3. Crawling: sitemap, robots.txt, real 404 page, one host (www or not), HTTPS redirects.
4. Without JavaScript: is the text and are the images present in the raw HTML?
5. Images: alt text, size, format. Page speed on mobile.
6. Enquiries, on a phone-width screen: click every quote button and check it reaches the
   form; try phone numbers with spaces and country code; check phone, email and WhatsApp are
   easy to find. Do not send test enquiries to the live form without asking.
7. Measurement: what is tracked (form, phone, email clicks), and what consent hides.
8. Products or services that exist in the business but have no page.

RULES
- Use only facts found on the site or given by me. Never invent specs, certificates, prices,
  reviews or customer numbers.
- Never change contact details; report mismatches.
- Do not redirect spam or unrelated old pages; redirect only to a matching page.
- Say what you verified, what you guessed and what you could not check.
- Do not promise rankings or more enquiries.

REPORT
A short numbered list, biggest problem first: what is wrong, proof, fix, who does it
(you or me). Then ask which numbers to do.

AFTER I APPROVE
Make the smallest change, build and test it, show me the result. Commit and push only when
I say so. After it is live, re-test the live site and write SEO.md: what was done, how, why,
and what is still open.
```
