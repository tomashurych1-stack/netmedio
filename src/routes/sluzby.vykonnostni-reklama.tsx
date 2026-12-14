import { createFileRoute, Link } from "@tanstack/react-router";
import IndustryLinks from "@/components/industry/IndustryLinks";
import { ArrowRight, ArrowUpRight, Check, Globe, ShoppingCart, Building2, Handshake } from "lucide-react";
import { SITE } from "@/lib/seo";
import { cases } from "@/data/cases";
import { posts } from "@/data/posts";

const URL = `${SITE}/sluzby/vykonnostni-reklama`;
const TITLE = "PPC reklama a správa kampaní | Google Ads, Sklik, Meta Ads | Netmedio";
const DESCRIPTION =
  "Správa PPC kampaní pod jednou střechou: Google Ads, Sklik, Meta Ads, Performance Max, Heureka.cz i produktové feedy. Reklamu propojujeme s webem, měřením a daty. Správa od 4 000 Kč / měsíc.";

const channels = [
  { title: "Google Ads", chips: ["Search", "Performance Max", "Shopping", "YouTube", "Remarketing"], desc: "Zachycení existující poptávky ve vyhledávání, akvizice nových zákazníků i produktové kampaně pro e-shopy.", to: "/sluzby/google-ads" },
  { title: "Sklik & Seznam", chips: ["Search", "Obsahová síť", "Retargeting", "Zboží.cz"], desc: "Kampaně v českém ekosystému Seznamu jako doplněk Google Ads nebo samostatný kanál.", to: "/sluzby/sklik" },
  { title: "Meta Ads", chips: ["Facebook", "Instagram", "Akvizice", "Katalogové kampaně"], desc: "Získávání nové poptávky, podpora e-commerce a opětovné oslovení návštěvníků.", to: "/sluzby/meta-ads" },
  { title: "Produktové srovnávače", chips: ["Heureka.cz", "Zboží.cz", "Glami", "Feedy"], desc: "Produktová inzerce a feedy, aby e-shop využil celý svůj výkonnostní potenciál.", to: "/sluzby/produktove-srovnavace" },
] as const;

const segments = [
  { icon: ShoppingCart, title: "E-shopy", desc: "Objednávky, obrat, ROAS, PNO a ziskovost." },
  { icon: Building2, title: "B2B", desc: "Relevantní poptávky, kvalifikované obchodní příležitosti a návratnost." },
  { icon: Handshake, title: "Služby", desc: "Rezervace, poptávky, noví zákazníci a cena za jejich získání." },
];

const caseSlugs = ["google-ads-eshop-moda", "b2b-web-analytika"];
const featuredCases = caseSlugs
  .map((slug) => cases.find((c) => c.slug === slug))
  .filter((c): c is (typeof cases)[number] => Boolean(c));

const ppcPostSlugs = ["kolik-stoji-ppc-kampane-2026", "google-ads-vs-sklik", "jak-poznat-dobrou-ppc-agenturu"];
const ppcPosts = ppcPostSlugs
  .map((slug) => posts.find((p) => p.slug === slug))
  .filter((p): p is (typeof posts)[number] => Boolean(p));

const process = [
  { title: "Audit a měření", desc: "Projdeme kampaně, účty, měření, web a feedy." },
  { title: "Strategie", desc: "Určíme kanály, strukturu kampaní, cíle a KPI." },
  { title: "Implementace", desc: "Nastavíme kampaně a podle potřeby tracking, Merchant Center či feedy." },
  { title: "Optimalizace", desc: "Pracujeme s dotazy, biddingem, publiky, kreativou, rozpočty a landing pages." },
  { title: "Vyhodnocení", desc: "Výsledky interpretujeme v obchodním kontextu a navrhujeme další kroky." },
];

const faq = [
  { q: "Kolik stojí správa PPC kampaní?", a: "Správa jednoho reklamního systému (např. Google Ads nebo Sklik) začíná od 4 000 Kč měsíčně, kombinace více systémů od 7 000 Kč měsíčně. Konkrétní cena závisí na rozsahu spolupráce a velikosti účtu. Reklamní rozpočet se hradí zvlášť přímo reklamním platformám." },
  { q: "Jaký rozpočet na reklamu potřebuji?", a: "Pro většinu segmentů dává smysl začít zhruba od 10 000 Kč měsíčně mediálního rozpočtu, u e-shopů s Performance Max spíše od 30 000 Kč — algoritmus potřebuje dost dat na učení. Přesný rozpočet navrhneme podle vašeho segmentu a cílů." },
  { q: "Google Ads nebo Sklik?", a: "Pro většinu firem je primární Google Ads, Sklik dává smysl jako doplněk — zejména pro regionální poptávku, starší cílovou skupinu a e-shopy přes Zboží.cz. Rozdělení rozpočtu vždy odvozujeme z dat, ne ze zvyku." },
  { q: "Potřebuji Google Ads i Meta Ads?", a: "Nemusíte. Google Ads zachytává existující poptávku, Meta Ads ji dokáže vytvářet a oslovovat nové zákazníky. Která kombinace dává smysl, záleží na produktu, marži a délce rozhodovacího procesu — doporučíme na konzultaci." },
  { q: "Co když už reklamní kampaně máme?", a: "Nemusíme začínat od nuly. Provedeme audit současných účtů — strukturu kampaní, měření, bidding i vyhledávací dotazy — a navrhneme konkrétní změny. Často stačí přepracovat nastavení stávajících kampaní." },
  { q: "Kdo bude vlastníkem reklamních účtů?", a: "Vždy vy. Reklamní účty, Merchant Center i analytika zůstávají ve vašem vlastnictví — my do nich vstupujeme přes partnerské přístupy. Po skončení spolupráce si necháváte všechna data i historii kampaní." },
  { q: "Jak měříte konverze?", a: "Standardem je GA4 s Google Tag Managerem, Enhanced Conversions a správně nastavený Consent Mode. U větších rozpočtů nasazujeme server-side tracking pro přesnější data a u B2B umíme měřit i offline konverze z CRM." },
  { q: "Jak probíhá reporting?", a: "Pravidelně a srozumitelně. Vyhodnocujeme výkon v obchodních číslech — obrat, objednávky, poptávky, CPA, ROAS — a vždy k nim přidáváme interpretaci a doporučené další kroky, ne jen tabulku dat." },
  { q: "Za jak dlouho lze vyhodnotit výsledky?", a: "První signály jsou vidět obvykle do 2–4 týdnů. Stabilní výkon a smysluplné vyhodnocení — zejména u automatizovaných strategií jako Performance Max — vyžaduje typicky 2–3 měsíce průběžné optimalizace." },
];

export const Route = createFileRoute("/sluzby/vykonnostni-reklama")({
  head: () => {
    const breadcrumbLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Domů", item: SITE },
        { "@type": "ListItem", position: 2, name: "Služby", item: `${SITE}/sluzby` },
        { "@type": "ListItem", position: 3, name: "Výkonnostní reklama", item: URL },
      ],
    };
    const serviceLd = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Správa výkonnostní reklamy (PPC)",
      description: DESCRIPTION,
      provider: { "@type": "Organization", name: "Netmedio", url: SITE },
      areaServed: "CZ",
      serviceType: "Performance marketing",
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "CZK",
        lowPrice: "4000",
        offerCount: "3",
      },
    };
    const faqLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    };
    return {
      meta: [
        { title: TITLE },
        { name: "description", content: DESCRIPTION },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:type", content: "website" },
        { property: "og:url", content: URL },
      ],
      links: [{ rel: "canonical", href: URL }],
      scripts: [breadcrumbLd, serviceLd, faqLd].map((ld) => ({
        type: "application/ld+json",
        children: JSON.stringify(ld),
      })),
    };
  },
  component: PpcMicrosite,
});

function PrimaryCta({ children = "Nezávazná konzultace" }: { children?: React.ReactNode }) {
  return (
    <Link
      to="/"
      hash="kontakt"
      className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
    >
      {children}
      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">{children}</p>;
}

const sec = "section-padding pt-0 pb-14 md:pb-20";
const body = "text-foreground/75";

function PpcMicrosite() {
  return (
    <article>
      {/* Breadcrumbs */}
      <div className="section-padding pt-8 pb-0">
        <div className="max-w-5xl mx-auto">
          <nav className="text-xs text-muted-foreground" aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link to="/" className="hover:text-foreground">Domů</Link></li>
              <li aria-hidden>›</li>
              <li><Link to="/sluzby" className="hover:text-foreground">Služby</Link></li>
              <li aria-hidden>›</li>
              <li className="text-foreground">Výkonnostní reklama</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* 1. Hero + důvěryhodnost */}
      <header className="section-padding pt-8 pb-14 md:pb-20">
        <div className="max-w-5xl mx-auto">
          <Eyebrow>PPC a výkonnostní marketing</Eyebrow>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] mb-5">
            PPC reklama, která přivádí zákazníky
          </h1>
          <p className={`text-lg md:text-xl ${body} max-w-3xl leading-relaxed mb-7`}>
            Spravujeme Google Ads, Sklik, Meta Ads a produktové srovnávače. Propojujeme reklamní
            kampaně, kvalitní měření a optimalizaci webu s cílem dosahovat lepších obchodních výsledků.
          </p>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <PrimaryCta />
            <a
              href="#audit"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm text-foreground hover:border-primary/40 transition-colors"
            >
              Prověřit stávající kampaně
            </a>
          </div>
          <p className="text-sm text-foreground/70 mb-8">
            Správa od <span className="text-foreground font-medium">4 000 Kč / měsíc</span>{" "}
            · <a href="#cenik" className="underline underline-offset-4 hover:text-primary">ceník</a>
          </p>
          <ul aria-label="Důvěra a zkušenosti" className="flex flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl border border-border bg-card px-6 py-4 text-sm">
            {["15+ let zkušeností (od roku 2010)", "100+ projektů", "Google Partner", "Certifikace Google Ads a GA4", "Klienti v ČR i EU"].map((t) => (
              <li key={t} className="inline-flex items-center gap-2"><Check className="w-4 h-4 text-primary" /><span className="text-foreground/90">{t}</span></li>
            ))}
          </ul>
        </div>
      </header>

      {/* 2. Reklamní systémy */}
      <section className={sec}>
        <div className="max-w-5xl mx-auto">
          <Eyebrow>Reklamní systémy</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">Jeden partner pro celý výkonnostní marketing</h2>
          <p className={`${body} max-w-3xl mb-8 leading-relaxed`}>
            Kanály nevybíráme podle toho, co chceme prodat, ale podle vašeho produktu, zákazníků a cílů.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {channels.map((ch) => (
              <Link key={ch.title} to={ch.to} className="group rounded-2xl border border-border bg-card p-6 hover:border-primary/40 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold">{ch.title}</h3>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                </div>
                <div className="flex flex-wrap gap-2 mb-3">
                  {ch.chips.map((c) => (
                    <span key={c} className="text-xs text-foreground/70 border border-border rounded-full px-3 py-1">{c}</span>
                  ))}
                </div>
                <p className={`text-sm ${body} leading-relaxed`}>{ch.desc}</p>
              </Link>
            ))}
          </div>
          <p className={`mt-5 text-sm ${body}`}>
            Základem všech kampaní je správné měření.{" "}
            <Link to="/sluzby/$slug" params={{ slug: "analytika-reporting" }} className="text-foreground hover:text-primary underline underline-offset-4 inline-flex items-center gap-1">
              Měření & analytika <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </p>
        </div>
      </section>

      {/* 3. Typy podnikání a KPI */}
      <section className={sec}>
        <div className="max-w-5xl mx-auto">
          <Eyebrow>Podle typu podnikání</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">Neoptimalizujeme na kliknutí. Optimalizujeme na výsledek.</h2>
          <p className={`${body} max-w-3xl mb-8 leading-relaxed`}>
            Na začátku spolupráce definujeme, podle čeho se úspěch pozná — a podle toho kampaně nastavujeme i vyhodnocujeme.
          </p>
          <div className="grid md:grid-cols-3 gap-px rounded-2xl border border-border bg-border overflow-hidden">
            {segments.map((s) => (
              <div key={s.title} className="bg-card p-6">
                <div className="flex items-center gap-3 mb-3">
                  <s.icon className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                </div>
                <p className={`text-sm ${body} leading-relaxed`}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Konkurenční výhoda */}
      <section className={sec}>
        <div className="max-w-5xl mx-auto rounded-2xl border border-primary/30 bg-card p-8 md:p-10">
          <Eyebrow>Kampaň je jen jedna část výsledku</Eyebrow>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">
            Neřešíme pouze reklamu. Řešíme celý výkon vašeho marketingu.
          </h2>
          <p className={`${body} leading-relaxed max-w-3xl mb-7`}>
            Výsledek reklamy ovlivňuje kvalita webu, landing page, rychlost, měření, produktový feed
            i zpracování poptávky. Proto řešíme celý řetězec:
          </p>
          <div className="flex flex-wrap items-center gap-2 mb-7">
            {["Reklama", "Web / landing page", "Měření", "Data", "Optimalizace"].map((step, i, arr) => (
              <span key={step} className="inline-flex items-center gap-2">
                <span className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium">{step}</span>
                {i < arr.length - 1 && <ArrowRight className="w-4 h-4 text-primary" aria-hidden />}
              </span>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-6 md:gap-10">
            <p className={`${body} leading-relaxed text-sm md:text-base`}>
              Když kampaně brzdí web, landing page, měření nebo technický problém, nekončíme
              doporučením „předejte to vývojáři“.{" "}
              <Link to="/sluzby/tvorba-webu" className="text-primary hover:underline">Weby</Link>,{" "}
              <Link to="/sluzby/$slug" params={{ slug: "analytika-reporting" }} className="text-primary hover:underline">analytiku</Link>{" "}
              i{" "}
              <Link to="/sluzby/$slug" params={{ slug: "ai-automatizace" }} className="text-primary hover:underline">automatizace</Link>{" "}
              řešíme sami — bez koordinace několika dodavatelů.
            </p>
            <p className={`${body} leading-relaxed text-sm md:text-base`}>
              Algoritmy Google i Meta optimalizují podle dat, která dostávají. Proto je měření
              základem každé spolupráce: GA4, Google Tag Manager, Consent Mode, Enhanced Conversions,
              server-side tracking a offline konverze z CRM — a kontrola, že čísla v účtech odpovídají
              skutečným objednávkám a poptávkám.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Případové studie */}
      <section className={sec}>
        <div className="max-w-5xl mx-auto">
          <Eyebrow>Výsledky v praxi</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">Případové studie</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {featuredCases.map((c) => (
              <Link key={c.slug} to="/case-studies/$slug" params={{ slug: c.slug }} className="group rounded-2xl border border-border bg-card p-6 md:p-7 flex flex-col hover:border-primary/40 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs uppercase tracking-wider text-foreground/70">{c.industry}</span>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <p className={`text-sm ${body} flex-1`}>{c.initialSituation[0]}</p>
                <p className="mt-5 pt-5 border-t border-border text-xl font-semibold text-primary">{c.headlineResult}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Ceník */}
      <section id="cenik" className={`${sec} scroll-mt-24`}>
        <div className="max-w-5xl mx-auto">
          <Eyebrow>Ceník</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">Kolik stojí správa reklamy</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { t: "Jeden reklamní systém", p: "od 4 000 Kč / měsíc", d: "Například Google Ads nebo Sklik. Optimalizace, kontrola výkonu a reporting.", hl: false },
              { t: "Více reklamních systémů", p: "od 7 000 Kč / měsíc", d: "Například Google Ads + Sklik nebo Meta Ads. Společná strategie napříč kanály.", hl: true },
              { t: "Komplexní výkonnostní marketing", p: "individuální nabídka", d: "Větší účty, e-commerce, feedy, analytika a technická řešení.", hl: false },
            ].map((x) => (
              <div key={x.t} className={`rounded-2xl border ${x.hl ? "border-primary/40" : "border-border"} bg-card p-6`}>
                <p className="text-xs uppercase tracking-wider text-foreground/70 mb-2">{x.t}</p>
                <p className="text-2xl font-semibold text-primary mb-2">{x.p}</p>
                <p className={`text-sm ${body} leading-relaxed`}>{x.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-primary/30 bg-primary/5 px-5 py-4 text-sm">
            <p className="text-foreground font-medium">Reklamní rozpočet se hradí samostatně, přímo reklamním platformám.</p>
            <p className={`${body} mt-1`}>Konkrétní cena závisí na rozsahu spolupráce a velikosti reklamního účtu. Úvodní konzultace je zdarma.</p>
          </div>
        </div>
      </section>

      {/* 7. Proces */}
      <section id="proces" className={`${sec} scroll-mt-24`}>
        <div className="max-w-5xl mx-auto">
          <Eyebrow>Proces spolupráce</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">Od auditu k dlouhodobému růstu</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-6 border-t border-border pt-6">
            {process.map((s, i) => (
              <li key={s.title}>
                <span className="text-primary font-semibold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-semibold mt-1 mb-1">{s.title}</h3>
                <p className={`text-sm ${body} leading-relaxed`}>{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. Audit */}
      <section id="audit" className={`${sec} scroll-mt-24`}>
        <div className="max-w-5xl mx-auto rounded-2xl border border-border bg-card p-8 md:p-10 grid md:grid-cols-[1fr_auto] gap-6 md:items-center">
          <div>
            <Eyebrow>Už kampaně máte?</Eyebrow>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3">Kampaně už běží, ale nejste si jistí jejich výkonem?</h2>
            <p className={`${body} leading-relaxed max-w-2xl`}>
              Převezmeme stávající účty, zkontrolujeme strukturu, měření, feedy, rozpočty a landing pages
              a navrhneme konkrétní změny. Nemusíte začínat od nuly.
            </p>
          </div>
          <div className="shrink-0"><PrimaryCta>Probrat současné kampaně</PrimaryCta></div>
        </div>
      </section>

      {/* 9. Obory */}
      <IndustryLinks service="vykonnostni-reklama" />

      {/* 10. FAQ */}
      <section className={sec}>
        <div className="max-w-3xl mx-auto">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">Často kladené otázky</h2>
          <div className="border-t border-border">
            {faq.map((f) => (
              <details key={f.q} className="group border-b border-border py-5">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-medium">
                  {f.q}
                  <span className="text-primary group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className={`mt-3 text-sm ${body} leading-relaxed`}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Související služby a články */}
      <section className={sec}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
          <div>
            <Eyebrow>Související služby</Eyebrow>
            <ul className="border-t border-border">
              {[
                { title: "Tvorba webů", desc: "Weby a landing pages připravené pro konverze.", slug: "tvorba-webu" },
                { title: "Analytika a reporting", desc: "Přesná data pro rozhodování a optimalizaci.", slug: "analytika-reporting" },
                { title: "AI automatizace", desc: "Automatizace procesů, leadů a práce s daty.", slug: "ai-automatizace" },
              ].map((s) => (
                <li key={s.slug} className="border-b border-border">
                  <Link to="/sluzby/$slug" params={{ slug: s.slug }} className="group flex items-start justify-between gap-4 py-4">
                    <span>
                      <span className="block font-medium group-hover:text-primary transition-colors">{s.title}</span>
                      <span className={`block text-sm ${body}`}>{s.desc}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0 mt-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow>Z blogu</Eyebrow>
            <ul className="border-t border-border">
              {ppcPosts.map((p) => (
                <li key={p.slug} className="border-b border-border">
                  <Link to="/blog/$slug" params={{ slug: p.slug }} className="group flex items-start justify-between gap-4 py-4">
                    <span>
                      <span className="block font-medium group-hover:text-primary transition-colors">{p.title}</span>
                      <span className={`block text-xs ${body} mt-1`}>{p.category} · {p.readingTime} min</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0 mt-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 12. Finální CTA */}
      <section className={sec}>
        <div className="max-w-5xl mx-auto rounded-2xl border border-primary/30 bg-card p-10 text-center">
          <Globe className="w-8 h-8 text-primary mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-semibold mb-3">Pojďme zjistit, kde může vaše reklama růst</h2>
          <p className={`${body} mb-6 max-w-xl mx-auto`}>
            Projdeme současné kampaně, měření a cíle a navrhneme další postup. Bez závazku.
          </p>
          <div className="flex justify-center"><PrimaryCta /></div>
        </div>
      </section>
    </article>
  );
}
