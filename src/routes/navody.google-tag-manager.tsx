import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { OG_IMAGE, imageMeta } from "@/lib/seo";

const SITE = "https://www.netmedio.cz";
const URL = `${SITE}/navody/google-tag-manager`;
const TITLE = "Jak nasdílet přístup do Google Tag Manageru (GTM)";
const DESC =
  "Jednoduchý návod krok za krokem, jak udělit přístup do Google Tag Manageru agentuře Netmedio pro nastavení analytiky a konverzního měření.";
const EMAIL = "tomas@netmedio.cz";
const GTM_URL = "https://tagmanager.google.com/";
const GOOGLE_HELP_URL = "https://support.google.com/tagmanager/answer/6107011?hl=cs";

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Netmedio", item: SITE },
    { "@type": "ListItem", position: 2, name: "Návody", item: `${SITE}/navody` },
    { "@type": "ListItem", position: 3, name: "Google Tag Manager", item: `${SITE}/navody` },
    { "@type": "ListItem", position: 4, name: TITLE, item: URL },
  ],
};

const howToLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: TITLE,
  description: DESC,
  step: [
    {
      "@type": "HowToStep",
      name: "Přihlaste se do Google Tag Manageru",
      text: "Otevřete Google Tag Manager a vyberte kontejner odpovídající vašemu webu.",
      url: `${URL}#krok-1`,
    },
    {
      "@type": "HowToStep",
      name: "Otevřete administraci",
      text: "V horní navigaci klikněte na Administrátor (Admin).",
      url: `${URL}#krok-2`,
    },
    {
      "@type": "HowToStep",
      name: "Přejděte do správy uživatelů",
      text: "Ve sloupci Kontejner vyberte možnost Správa uživatelů (User Management).",
      url: `${URL}#krok-3`,
    },
    {
      "@type": "HowToStep",
      name: "Přidejte nového uživatele",
      text: `Klikněte na tlačítko +, vyberte Přidat uživatele a zadejte e-mail ${EMAIL}.`,
      url: `${URL}#krok-4`,
    },
    {
      "@type": "HowToStep",
      name: "Nastavte oprávnění",
      text: "Na úrovni kontejneru nastavte oprávnění Publikování (Publish).",
      url: `${URL}#krok-5`,
    },
    {
      "@type": "HowToStep",
      name: "Odešlete pozvánku",
      text: "Klikněte na Pozvat (Invite). Po obdržení a přijetí pozvánky můžeme začít s nastavením měření.",
      url: `${URL}#krok-6`,
    },
  ],
};

export const Route = createFileRoute("/navody/google-tag-manager")({
  head: () => ({
    meta: [
      { title: `${TITLE} | Netmedio` },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      ...imageMeta(OG_IMAGE),
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(breadcrumbLd) },
      { type: "application/ld+json", children: JSON.stringify(howToLd) },
    ],
  }),
  component: GuideGoogleTagManager,
});

function Step({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li id={`krok-${n}`} className="scroll-mt-28 rounded-2xl border border-border bg-card p-6">
      <p className="text-xs uppercase tracking-[0.2em] text-primary mb-2">Krok {n}</p>
      <h2 className="text-lg font-semibold mb-3">{title}</h2>
      <div className="text-sm text-muted-foreground space-y-3 leading-relaxed">{children}</div>
      <GtmDiagram step={n} />
    </li>
  );
}

function EmailBox() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-xl border border-primary/30 bg-[var(--surface)]/60 p-5 flex flex-wrap items-center justify-between gap-3">
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wider text-muted-foreground/90 mb-1">
          E-mail k zadání
        </p>
        <p className="text-base md:text-lg font-semibold text-foreground break-all">{EMAIL}</p>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label={`Zkopírovat e-mail ${EMAIL}`}
        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-foreground hover:border-primary/40 transition-colors"
      >
        {copied ? <Check className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4" />}
        <span aria-live="polite">{copied ? "Zkopírováno" : "Kopírovat"}</span>
      </button>
    </div>
  );
}

function DiagramLabel({ children }: { children: React.ReactNode }) {
  return <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{children}</span>;
}

function GtmDiagram({ step }: { step: number }) {
  return (
    <figure className="mt-5 rounded-xl border border-border bg-background p-3 sm:p-4">
      <div aria-hidden="true" className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="flex items-center justify-between gap-3 border-b border-border px-3 py-2">
          <span className="text-[11px] font-medium text-foreground">Google Tag Manager</span>
          <span className="rounded border border-border px-1.5 py-0.5 text-[9px] text-muted-foreground">
            GTM
          </span>
        </div>
        <div className="p-3 sm:p-4 text-[11px] sm:text-xs">
          {step === 1 && (
            <div className="space-y-3">
              <DiagramLabel>Výběr kontejneru</DiagramLabel>
              <div className="rounded-lg border border-primary/50 bg-primary/5 p-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-foreground">Kontejner vašeho webu</p>
                    <p className="mt-1 text-muted-foreground">www.vasweb.cz</p>
                  </div>
                  <span className="shrink-0 rounded border border-border px-2 py-1 text-muted-foreground">
                    GTM-XXXXXXX
                  </span>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <DiagramLabel>Horní navigace</DiagramLabel>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-md border border-border px-3 py-2">Pracovní prostor</span>
                <span className="rounded-md border border-border px-3 py-2">Verze</span>
                <span className="rounded-md border border-primary bg-primary/10 px-3 py-2 font-medium text-primary">
                  Administrátor
                </span>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid grid-cols-[0.8fr_1.2fr] gap-3">
              <div className="rounded-lg border border-border p-3">
                <DiagramLabel>Účet</DiagramLabel>
                <p className="mt-3 text-muted-foreground">Správa uživatelů</p>
              </div>
              <div className="rounded-lg border border-border p-3">
                <DiagramLabel>Kontejner</DiagramLabel>
                <p className="mt-3 rounded-md border border-primary bg-primary/10 px-2 py-2 font-medium text-primary">
                  Správa uživatelů
                </p>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <DiagramLabel>Správa uživatelů</DiagramLabel>
                <span className="rounded-md border border-primary bg-primary/10 px-2.5 py-1.5 font-medium text-primary">
                  + Přidat uživatele
                </span>
              </div>
              <div className="rounded-lg border border-border p-3">
                <DiagramLabel>E-mailová adresa</DiagramLabel>
                <p className="mt-2 break-all font-medium text-foreground">{EMAIL}</p>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-3">
              <DiagramLabel>Oprávnění kontejneru</DiagramLabel>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <span className="rounded-md border border-border px-2 py-2 text-center">Čtení</span>
                <span className="rounded-md border border-border px-2 py-2 text-center">Úprava</span>
                <span className="rounded-md border border-border px-2 py-2 text-center">Schvalování</span>
                <span className="rounded-md border border-primary bg-primary/10 px-2 py-2 text-center font-medium text-primary">
                  Publikování
                </span>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-3">
              <div className="rounded-lg border border-border p-3">
                <DiagramLabel>Nová pozvánka</DiagramLabel>
                <p className="mt-2 break-all font-medium text-foreground">{EMAIL}</p>
                <p className="mt-1 text-primary">Oprávnění: Publikování</p>
              </div>
              <span className="inline-flex rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground">
                Pozvat
              </span>
            </div>
          )}
        </div>
      </div>
      <figcaption className="mt-2 text-[11px] text-muted-foreground">
        Názorné schéma postupu, nikoli skutečný screenshot. Rozhraní GTM se může mírně lišit.
      </figcaption>
    </figure>
  );
}

function GuideGoogleTagManager() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="pt-24">
        <header className="section-padding pt-10">
          <div className="max-w-3xl mx-auto">
            <nav aria-label="Drobečková navigace" className="text-xs text-muted-foreground mb-6">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link to="/" className="hover:text-foreground transition-colors">
                    Netmedio
                  </Link>
                </li>
                <li aria-hidden="true">›</li>
                <li>
                  <Link to="/navody" className="hover:text-foreground transition-colors">
                    Návody
                  </Link>
                </li>
                <li aria-hidden="true">›</li>
                <li>Google Tag Manager</li>
                <li aria-hidden="true">›</li>
                <li className="text-foreground">{TITLE}</li>
              </ol>
            </nav>

            <p className="text-xs uppercase tracking-[0.2em] text-primary mb-4">
              Google Tag Manager — návod
            </p>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">{TITLE}</h1>
            <p className="text-lg text-muted-foreground">
              Abychom mohli správně nastavit konverzní měření, webovou analytiku a marketingové
              značky, potřebujeme přístup do vašeho Google Tag Manageru. Přístup nám můžete bezpečně
              udělit bez sdílení přihlašovacích údajů.
            </p>
            <a
              href={GTM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Otevřít Google Tag Manager <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </header>

        <section className="section-padding pt-12">
          <div className="max-w-3xl mx-auto">
            <ol className="space-y-4">
              <Step n={1} title="Přihlaste se do Google Tag Manageru">
                <p>
                  Otevřete{" "}
                  <a
                    href={GTM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline underline-offset-4"
                  >
                    Google Tag Manager
                  </a>{" "}
                  a vyberte <strong className="text-foreground">kontejner odpovídající vašemu webu</strong>.
                </p>
              </Step>

              <Step n={2} title="Otevřete administraci">
                <p>
                  V horní navigaci klikněte na{" "}
                  <strong className="text-foreground">Administrátor (Admin)</strong>.
                </p>
              </Step>

              <Step n={3} title="Přejděte do správy uživatelů">
                <p>
                  Ve sloupci <strong className="text-foreground">Kontejner</strong> vyberte možnost{" "}
                  <strong className="text-foreground">Správa uživatelů (User Management)</strong>.
                </p>
              </Step>

              <Step n={4} title="Přidejte nového uživatele">
                <p>
                  Klikněte na tlačítko <strong className="text-foreground">„+“</strong> a vyberte
                  možnost <strong className="text-foreground">Přidat uživatele</strong>.
                </p>
                <p>Zadejte e-mailovou adresu:</p>
                <EmailBox />
              </Step>

              <Step n={5} title="Nastavte oprávnění">
                <p>
                  Na úrovni kontejneru nastavte oprávnění{" "}
                  <strong className="text-primary">Publikování (Publish)</strong>, abychom mohli
                  vytvářet, upravovat, testovat a publikovat marketingové a analytické značky.
                </p>
              </Step>

              <Step n={6} title="Odešlete pozvánku">
                <p>
                  Klikněte na tlačítko <strong className="text-foreground">Pozvat (Invite)</strong>.
                  Jakmile pozvánku obdržíme a přijmeme, můžeme začít s nastavením měření.
                </p>
              </Step>
            </ol>

            <div className="mt-10 rounded-2xl border border-primary/30 bg-card p-6">
              <div className="flex items-start gap-4">
                <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
                <div>
                  <h2 className="text-lg font-semibold mb-2">Váš účet zůstává pod vaší kontrolou</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Vlastnictví účtu zůstává plně ve vašich rukou. Udělená oprávnění můžete kdykoliv
                    změnit nebo odebrat. Není nutné sdílet heslo ani jiné přihlašovací údaje.
                  </p>
                </div>
              </div>
            </div>

            <a
              href={GOOGLE_HELP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm text-primary hover:underline underline-offset-4"
            >
              Oficiální nápověda Google ke správě uživatelů
              <ExternalLink className="w-4 h-4" />
            </a>

            <div className="mt-16 rounded-2xl border border-primary/30 bg-card p-10 text-center">
              <h2 className="text-2xl md:text-3xl font-semibold mb-3">
                Nedaří se vám přístup nastavit?
              </h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Ozvěte se nám a s nastavením vám pomůžeme.
              </p>
              <Link
                to="/"
                hash="kontakt"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Napsat nám <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="mt-10">
              <Link
                to="/navody"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Všechny návody
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
