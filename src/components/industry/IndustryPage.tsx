import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, ExternalLink, Quote } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import type { Industry } from "@/data/industries";
import { SITE } from "@/lib/seo";
import { trackIndustryProjectClick } from "@/lib/gtm";
import IndustryIcon from "./IndustryIcon";
import type { ReactNode } from "react";

export function industryHead(ind: Industry) {
  const url = `${SITE}${ind.path}`;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Domů", item: SITE },
        { "@type": "ListItem", position: 2, name: ind.h1, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: ind.h1,
      description: ind.description,
      url,
      provider: { "@type": "Organization", name: "Netmedio", url: SITE },
      areaServed: "CZ",
      audience: { "@type": "BusinessAudience", name: ind.formLabel },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `Marketingové služby – ${ind.formLabel}`,
        itemListElement: ind.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.label } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ind.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  return {
    meta: [
      { title: ind.title },
      { name: "description", content: ind.description },
      { property: "og:title", content: ind.title },
      { property: "og:description", content: ind.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: ind.title },
      { name: "twitter:description", content: ind.description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: ld.map((x) => ({ type: "application/ld+json", children: JSON.stringify(x) })),
  };
}

function PrimaryCta() {
  return (
    <a
      href="#kontakt"
      className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
    >
      Nezávazná konzultace
      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

function Head({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <>
      <p className="text-xs uppercase tracking-[0.2em] text-primary mb-4">{eyebrow}</p>
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">{title}</h2>
      {intro && <p className="text-muted-foreground max-w-3xl mb-10 leading-relaxed">{intro}</p>}
    </>
  );
}

export default function IndustryPage({ ind, experience }: { ind: Industry; experience?: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="pt-24">
        <article>
          <div className="section-padding pt-8 pb-0">
            <div className="max-w-5xl mx-auto">
              <nav className="text-xs text-muted-foreground" aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-2">
                  <li><Link to="/" className="hover:text-foreground">Domů</Link></li>
                  <li aria-hidden>›</li>
                  <li className="text-foreground">{ind.h1}</li>
                </ol>
              </nav>
            </div>
          </div>

          <header className="section-padding pt-8">
            <div className="max-w-5xl mx-auto">
              <p className="text-xs uppercase tracking-[0.2em] text-primary mb-4 inline-flex items-center gap-2">
                <IndustryIcon icon={ind.icon} className="w-4 h-4" /> {ind.eyebrow}
              </p>
              <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] mb-6">{ind.h1}</h1>
              <p className="text-xl md:text-2xl text-foreground/90 font-medium mb-5 max-w-3xl">{ind.claim}</p>
              <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed mb-8">{ind.lead}</p>
              <PrimaryCta />
            </div>
          </header>

          {experience}

          <section className="section-padding pt-0">
            <div className="max-w-5xl mx-auto">
              <Head eyebrow="Jak pomáháme" title={ind.helpTitle} />
              <div className="grid md:grid-cols-2 gap-4">
                {ind.help.map((h) => (
                  <div key={h.title} className="rounded-2xl border border-border bg-card p-6">
                    <h3 className="text-lg font-semibold mb-2">{h.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{h.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="section-padding pt-0">
            <div className="max-w-5xl mx-auto">
              <Head eyebrow="Marketingové služby" title="Služby, které propojujeme" />
              <div className="grid md:grid-cols-3 gap-4">
                {ind.services.map((s) => (
                  <Link
                    key={s.label}
                    to={s.to}
                    params={s.params as never}
                    className="group rounded-2xl border border-border bg-card p-6 hover:border-primary/40 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2 gap-3">
                      <h3 className="font-semibold">{s.label}</h3>
                      <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  </Link>
                ))}
                {ind.extraService && (
                  <div className="rounded-2xl border border-border bg-card p-6">
                    <h3 className="font-semibold mb-2">{ind.extraService.label}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{ind.extraService.desc}</p>
                  </div>
                )}
              </div>
            </div>
          </section>

          <section className="section-padding pt-0">
            <div className="max-w-5xl mx-auto">
              <Head eyebrow="Know-how" title={ind.specificsTitle} intro={ind.specificsIntro} />
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
                {ind.specifics.map((s) => (
                  <li key={s.title} className="flex gap-3">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-1" />
                    <span>
                      <span className="block font-medium">{s.title}</span>
                      <span className="block text-sm text-muted-foreground leading-relaxed mt-1">{s.desc}</span>
                    </span>
                  </li>
                ))}
              </ul>
              {ind.specificsNote && (
                <p className="mt-8 border-l-2 border-primary/40 pl-5 text-sm text-muted-foreground max-w-3xl leading-relaxed">{ind.specificsNote}</p>
              )}
            </div>
          </section>

          {ind.examples && (
            <section className="section-padding pt-0">
              <div className="max-w-5xl mx-auto">
                <Head eyebrow="Z praxe" title="Příklady marketingového využití" intro="Ukázky postupů, které v oboru běžně navrhujeme. Konkrétní řešení vždy stavíme podle vaší situace." />
                <div className="grid md:grid-cols-2 gap-4">
                  {ind.examples.map((e) => (
                    <div key={e.title} className="rounded-2xl border border-border bg-card p-6">
                      <h3 className="font-semibold mb-2">{e.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{e.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {ind.references && ind.references.length > 0 && (
            <section className="section-padding pt-0">
              <div className="max-w-5xl mx-auto">
                <Head eyebrow="Reference" title="Spolupracujeme s firmami z oboru" />
                <div className="grid md:grid-cols-2 gap-4">
                  {ind.references.map((r) => (
                    <figure key={r.name} className="rounded-2xl border border-border bg-card p-6">
                      <p className="font-semibold">{r.name}</p>
                      <p className="text-sm text-muted-foreground mt-1">{r.desc}</p>
                      {r.quote && (
                        <blockquote className="mt-4 text-sm text-foreground/90 leading-relaxed flex gap-3">
                          <Quote className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>„{r.quote}“{r.author && <span className="block text-muted-foreground mt-2">— {r.author}</span>}</span>
                        </blockquote>
                      )}
                    </figure>
                  ))}
                </div>
              </div>
            </section>
          )}

          {ind.project && (
          <section className="section-padding pt-0">
            <div className="max-w-5xl mx-auto border-y border-border py-8 md:py-10 grid md:grid-cols-[1fr_auto] gap-6 md:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Specializovaný projekt Netmedio</p>
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3">{ind.project!.title}</h2>
                <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">{ind.project!.text}</p>
              </div>
              <a
                href={ind.project!.url}
                target="_blank"
                rel="noopener"
                onClick={() => trackIndustryProjectClick(ind.trackingId, ind.project!.url)}
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm text-foreground hover:border-primary/40 transition-colors shrink-0"
              >
                {ind.project!.cta} <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </section>
          )}

          <section className="section-padding pt-0">
            <div className="max-w-3xl mx-auto">
              <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">FAQ</p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">Často kladené otázky</h2>
              <div className="space-y-3">
                {ind.faq.map((f) => (
                  <details key={f.q} className="group rounded-2xl border border-border bg-card p-6">
                    <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-foreground font-medium">
                      {f.q}
                      <span className="text-primary group-open:rotate-45 transition-transform">+</span>
                    </summary>
                    <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </article>
        <ContactSection industry={ind.formLabel} />
      </main>
      <Footer />
    </div>
  );
}
