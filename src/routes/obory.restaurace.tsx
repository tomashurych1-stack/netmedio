import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import IndustryPage, { industryHead } from "@/components/industry/IndustryPage";
import { industries } from "@/data/industries";
import shotTapas from "@/assets/portfolio/tapasbarmiro.webp";

const ind = industries.restaurace;

function Experience() {
  return (
    <section className="section-padding pt-0">
      <div className="max-w-5xl mx-auto">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-4">Reference a zkušenosti</p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">Z praxe v gastronomii</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <a
            href="https://www.tapasbarmiro.cz"
            target="_blank"
            rel="noopener"
            className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/40 transition-colors"
          >
            <img src={shotTapas} alt="Web Tapas Bar Miro" className="w-full aspect-[16/9] object-cover object-top" loading="lazy" decoding="async" />
            <div className="p-6">
              <div className="flex items-center justify-between gap-3 mb-1">
                <h3 className="font-semibold">TapasBarMiro.cz</h3>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <p className="text-sm text-muted-foreground">Web restaurace s rezervacemi.</p>
            </div>
          </a>
          <div className="rounded-2xl border border-border bg-card p-6 flex flex-col justify-center">
            <h3 className="font-semibold mb-2">Jak propagovat restauraci?</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Praktický návod: web, Mapy Google, PPC, sociální sítě, recenze a e-mailing.
            </p>
            <Link
              to="/$year/$month/$day/$slug"
              params={{ year: "2022", month: "08", day: "01", slug: "jak-propagovat-restauraci" }}
              className="text-sm text-foreground hover:text-primary inline-flex items-center gap-1.5"
            >
              Přečíst článek <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export const Route = createFileRoute("/obory/restaurace")({
  head: () => industryHead(ind),
  component: () => <IndustryPage ind={ind} experience={<Experience />} />,
});
