import type { Metadata } from "next";
import Link from "next/link";

import { BeforeAfter } from "@/components/site/before-after";
import { CtaBand, Faq, JsonLd, PageHead } from "@/components/site/blocks";
import { ArrowUpRight, Check } from "@/components/site/icons";
import { PreviewOffer } from "@/components/site/offer";
import { PhoneRow } from "@/components/site/phone-row";
import { PayNote, PriceCards } from "@/components/site/pricing";
import { ProjectCard } from "@/components/site/project-card";
import { ReviewCard } from "@/components/site/review";
import { buildPlans } from "@/data/pricing";
import { projects } from "@/data/projects";
import { abs, breadcrumbLd } from "@/lib/site";

const PATH = "/website-design-for-dietitians";

export const metadata: Metadata = {
  title: "Website Design for Dietitians from £125",
  description:
    "Websites for UK dietitians and nutrition clinics: HCPC and BDA trust signals, discovery-call booking and guide sales. Four dietitian sites built. Fixed prices.",
  alternates: { canonical: PATH },
};

/** Only real dietitian clients, in the order they make the strongest case. */
const SLUGS = ["ask-your-dietitian", "gh-performance-nutrition", "family-wellbeing-dietitian", "london-dietitian"];

const needs = [
  {
    title: "Show you're the real thing",
    body: "“Dietitian” is a protected title in the UK, and clients are learning to check. Your HCPC registration, BDA membership and specialisms belong where a nervous visitor looks first, not buried on an About page.",
  },
  {
    title: "Make booking the easy part",
    body: "Most people arrive with a worry: a fussy toddler, a race coming up, a diagnosis. A clear “book a discovery call” at every decision point turns that worry into an appointment.",
  },
  {
    title: "Earn from what you already know",
    body: "Guides, meal plans and recorded webinars can sell while you're in clinic. Secure Stripe checkout and protected downloads mean you're paid before the file is sent.",
  },
  {
    title: "Answer the questions people Google",
    body: "Articles on weaning, fuelling a marathon or IBS bring in exactly the clients you want, and show your expertise before they've spoken to you.",
  },
];

const faqs = [
  {
    q: "How much does a website for a dietitian cost?",
    a: `With me, from £${(buildPlans[0].pricePence / 100).toFixed(0)} for a single page, £${(buildPlans[1].pricePence / 100).toFixed(2)} for up to 3 pages, £${(buildPlans[2].pricePence / 100).toFixed(2)} for up to 6 pages and £${(buildPlans[3].pricePence / 100).toFixed(2)} for up to 10 pages with a blog and online payments. Prices are fixed, with no VAT on top.`,
  },
  {
    q: "Can I sell my guides, meal plans or webinars on the site?",
    a: "Yes. Ask Your Dietitian and GH Performance Nutrition both sell paid resources through secure Stripe checkout, with the download only released once payment has gone through. Taking payments online is part of the Premium package.",
  },
  {
    q: "Can clients book a discovery call or consultation online?",
    a: "Yes. Growth and Premium sites include an enquiry or booking form built around how you work. If you already use a booking or practice-management system, I can link to it from every page.",
  },
  {
    q: "I'm a nutritionist or nutritional therapist, not a dietitian. Can you still help?",
    a: "Of course. The same things matter: trust, clear services and easy booking. I'll just make sure your titles and credentials are described accurately for your profession.",
  },
  {
    q: "I already have a WordPress, Wix or Squarespace site. Can you move it?",
    a: "Yes. Ask Your Dietitian was a slow WordPress and Elementor site. I rebuilt it in clean code and carried over the legal pages, newsletter sign-ups and analytics, so nothing was lost in the move.",
  },
  {
    q: "Do you only work with dietitians near Solihull?",
    a: "No. I'm based in Solihull, but my dietitian clients are in Essex, London and Swansea. Everything works by email, phone and video call.",
  },
];

export default function DietitiansPage() {
  const examples = SLUGS.map((s) => projects.find((p) => p.slug === s)!);
  const laura = examples[0];

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Websites for dietitians", path: PATH }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Website design for dietitians",
          serviceType: "Website design",
          audience: { "@type": "Audience", audienceType: "Dietitians, nutritionists and nutrition clinics" },
          provider: { "@id": `${abs("/")}#business` },
          areaServed: { "@type": "Country", name: "United Kingdom" },
          url: abs(PATH),
          offers: buildPlans.map((p) => ({
            "@type": "Offer",
            name: `${p.name} website`,
            price: (p.pricePence / 100).toFixed(2),
            priceCurrency: "GBP",
            url: abs("/pricing"),
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />

      <PageHead
        crumbs={[{ name: "Websites for dietitians" }]}
        eyebrow="Website design for dietitians"
        title="Websites for dietitians that turn worried visitors into booked clients."
        lead="I've designed and built websites for four UK dietitians: a clinic in Essex, a sports dietitian, a paediatric dietitian in Swansea and a practice in London. I know the trust signals your clients look for and how to get them to book."
      >
        <div className="hero__actions">
          <Link href="/contact" className="btn btn--accent">
            Get my free quote <ArrowUpRight />
          </Link>
          <Link href="#examples" className="btn btn--ghost">
            See the dietitian sites
          </Link>
        </div>
      </PageHead>

      <section className="section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <PhoneRow />
        </div>
      </section>

      {laura.review ? (
        <section className="section--tight">
          <div className="wrap wrap--narrow">
            <ReviewCard
              highlight
              stars={laura.review.stars}
              quote={laura.review.quote}
              name={laura.review.name}
              role={laura.review.role}
              href={`/work/${laura.slug}`}
              hrefLabel="Read the case study"
            />
          </div>
        </section>
      ) : null}

      <section className="section section--white">
        <div className="wrap cs-grid">
          <div>
            <p className="eyebrow">What a dietitian&apos;s website has to do</p>
            <h2 className="h2" style={{ marginTop: 18 }}>
              Built around how your clients choose who to see.
            </h2>
          </div>
          <div className="prose">
            {needs.map((n) => (
              <div key={n.title}>
                <h3>{n.title}</h3>
                <p>{n.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="examples">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">Real dietitian websites</p>
            <h2 className="h2">Four practices, four very different sites.</h2>
            <p className="lead" style={{ marginTop: 18 }}>
              Each one is designed around the people that dietitian helps: runners, anxious parents, clinic patients.
              No templates, and no two alike.
            </p>
          </div>
          <div className="work-grid">
            {examples.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      {laura.beforeAfter ? (
        <section className="section section--white">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">Before and after · Ask Your Dietitian</p>
              <h2 className="h2">From a slow WordPress site to a fast clinic site with its own shop.</h2>
            </div>
            <BeforeAfter before={laura.beforeAfter.before} after={laura.beforeAfter.after} name={laura.name} />
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="wrap cs-grid">
          <div>
            <p className="eyebrow">What&apos;s included</p>
            <h2 className="h2" style={{ marginTop: 18 }}>
              Everything a practice needs, nothing it doesn&apos;t.
            </h2>
          </div>
          <div className="prose">
            <ul className="check-list">
              {[
                "A design made for your practice and your clients, never a template",
                "Service and consultation pages that explain what happens and what it costs",
                "Discovery-call and enquiry buttons at every decision point",
                "HCPC, BDA and other memberships shown up front",
                "A proper privacy policy page, with a cookie banner available as an add-on",
                "Fast on a phone, where most people will find you",
                "Optional: articles, a resources shop and protected paid downloads",
              ].map((t) => (
                <li key={t}>
                  <Check />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p>
              Not sure what a site should cost? Read <Link href="/how-much-does-a-website-cost">how much a website
              costs in the UK</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--paper2">
        <div className="wrap">
          <div className="sec-head center" style={{ justifyItems: "center" }}>
            <p className="eyebrow">Prices for dietitians</p>
            <h2 className="h2">The same fixed prices for every practice.</h2>
          </div>
          <PriceCards />
          <PayNote />
        </div>
      </section>

      <PreviewOffer title="See your new practice homepage, free." />

      <section className="section">
        <div className="wrap wrap--narrow">
          <h2 className="h2" style={{ marginBottom: 32 }}>
            Questions dietitians ask me
          </h2>
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand title="Let's fill your diary." />
    </>
  );
}
