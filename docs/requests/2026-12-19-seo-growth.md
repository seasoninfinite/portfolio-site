# Getting BGG found on Google and Bing (19 Dec 2026)

Ben's brief (pasted): get the site found more on Google and Bing and bring in more enquiries; do everything possible; list what needs his sign-in, payment or codes.

Note: the brief said bggwebsitedesign.co.uk. The real domain is **bggwebsitedesign.com**.

## Already done before this request (this session)
- Search Console verified for bggwebsitedesign.com (HTML file), sitemap submitted (29 pages, Success).
- Canonical bug fixed (every page pointed at the .netlify.app address), now live.
- Full SEO audit, SERP check and security review done. Pages are technically clean; the gap is authority (reviews, links, Business Profile).
- Business schema (ProfessionalService, OfferCatalog with real prices, BreadcrumbList on inner pages) already in place.

## Done in this request
- New page `/website-design-for-dietitians`: four real dietitian client sites, Laura's real review, before/after slider, what's included, prices from `src/data/pricing.ts`, FAQs (with FAQPage + Service schema with real Offer prices).
  - Target search: "website design for dietitians" / "websites for dietitians" (UK). Competition is weak: US Squarespace agencies and thin keyword-stuffed local pages (localpage.uk). Nobody in the UK shows four real dietitian sites.
  - Linked from the home page (health section button), footer, About page, sitemap.
- 301 redirects for old URLs Google still reports as 404: `/websites-for-dietitians` → new page; `/concepts/*` → `/work/...`.
- IndexNow key file `public/6ef37e16f71951a65b95d4b561df3de1.txt` for Bing/Yandex.
- Accessible names: brand link and footer Send button (Lighthouse flags).

## Not done, and why
- **Solihull "small businesses" page:** `/web-design-solihull` already exists and targets that search. A second page would compete with it.
- **More case studies:** every real client already has one at `/work/<slug>` (5 clients). No new facts to add without asking clients for results (enquiry numbers etc.). Worth asking each client for one number.
- **Search Console "request indexing":** needs Ben signed in as bggwebsitedesign@gmail.com.

---

## 1. Review request email (Ben sends it, not Claude)

**Blocker:** a Google review link needs a *verified* Business Profile. Until it's verified, the link won't work. Once verified: Business Profile → "Ask for reviews" → copy the link, and paste it where it says [REVIEW LINK].

Send to: Laura (already reviewed on the site, so ask her to copy the same words to Google), Gemma, Varsha, Claudia, CJ.

> **Subject:** A quick favour?
>
> Hi [first name],
>
> I hope you're well. I'm trying to help more small businesses find me on Google, and a review from you would make a real difference.
>
> If you have two minutes, you can leave one here: [REVIEW LINK]
>
> A sentence or two about what it was like working together is plenty. No pressure at all if you'd rather not.
>
> Thank you, and thanks again for trusting me with your website.
>
> Ben
> BGG Website Design

Rules: don't offer anything in return (Google bans it, and so does UK law on incentivised reviews), and don't ask only happy clients while leaving others out.

## 2. Google Business Profile: does BGG qualify?

Google's rule: only businesses that **meet customers face to face** qualify, either at an address customers visit or by going to them. Online-only businesses are not eligible.
Sources: [Business eligibility guidelines](https://support.google.com/business/answer/13763036), [service-area businesses](https://support.google.com/business/answer/9157481).

- **If you do go and meet local clients in person** (at their shop, clinic or home, around Solihull/Birmingham): you qualify as a *service-area business*. Keep the address hidden, keep the service areas (within about 2 hours' drive), and finish the video verification.
- **If every client is by email, phone and video only:** you don't qualify. Google can suspend the profile, so don't verify it with a misleading video; skip it and rely on the directories and reviews below. (Reviews can then go on FreeIndex/Trustpilot instead.)

**Decided 19 Dec 2026: Ben works with every client online, so BGG does not qualify. Don't verify the profile; leave it unverified or delete it. Reviews go on FreeIndex/Trustpilot instead.**

## 3. Free directory listings (Ben creates the accounts)

Use exactly the same details everywhere (Google checks they match):

- **Name:** BGG Website Design
- **Website:** https://bggwebsitedesign.com
- **Email:** bggwebsitedesign@gmail.com
- **Location:** Solihull, West Midlands, B91 (hide the street address if asked)
- **Phone:** leave blank
- **Category:** Web Design / Website Designer
- **Short description (about 160 characters):**
  Fast, modern, hand-coded websites for small businesses and practitioners in Solihull, Birmingham and across the UK. Fixed prices from £125, no VAT.
- **Long description:**
  BGG Website Design builds fast, modern websites for small businesses, clinics and practitioners. Every site is custom-designed and hand-coded (no templates or page builders), looks great on phones, and is set up so Google can find it. Fixed prices: One Page £125, Starter £199.99, Growth £349.99, Premium £499.99, with no VAT on top. Care plans from £10 a month keep your site fast, safe and online. Based in Solihull, working with businesses across the West Midlands and the UK, including dietitians in London, Essex and Swansea. A free one-page preview may be available before you commit.
- **Services:** Website design · Website redesign · Small business websites · Websites for dietitians · Website care plans · Local SEO setup

Worth doing, in order:
1. **Bing Places** (bingplaces.com): import from Google once verified, or add by hand. Bing is Bing's own map.
2. **Apple Business Connect** (businessconnect.apple.com): Apple Maps and Siri.
3. **FreeIndex** (freeindex.co.uk): strong UK directory for freelancers; takes reviews.
4. **Yell** (yell.com): free basic listing. Decline any paid upsell.
5. **Thomson Local** (thomsonlocal.com): free listing.
6. **Cylex UK** (cylex-uk.co.uk) and **Hotfrog UK** (hotfrog.co.uk): quick, free, minor value.
7. **Clutch** (clutch.co) or **DesignRush**: web-design-specific directories. Free profile; mostly useful once you have reviews.

Skip anything that asks for payment to "boost" or "verify".

## 4. Client-site footer credits (biggest link win)

With each client's permission, a small "Website by BGG Website Design" link in their footer. Real sites linking to you is what the Solihull agencies have and you don't.

## 5. Follow-up, 19 Dec (afternoon)
- Titles retargeted (commit f8b6307): home "Cheap Website Design Solihull & UK from £125", Solihull "Web Design Solihull | Cheap Websites from £125", Birmingham likewise, affordable page "Cheap Websites UK from £125 | Affordable Web Design", pricing "from £125". "From £199.99" replaced with £125 wherever it claimed to be the lowest price; share image too.
- **Deploy refused: bengerrardgrobler is out of Netlify credits** (account cycle started 29 Nov, so expect a reset around 29 Dec). The commit is on GitHub; trigger a build (POST /sites/c7733f49-.../builds) once credits are back, then request indexing for /, /web-design-solihull, /affordable-website-design, /web-design-birmingham, /pricing.
- Indexing requested 19 Dec: /website-design-for-dietitians, /work/ask-your-dietitian, /work/london-dietitian, /work/family-wellbeing-dietitian, /work/cjg-medical-services.
