import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { industries, industryLinksByService } from "@/data/industries";
import IndustryIcon from "./IndustryIcon";

/** Decentní kontextové odkazy na oborové stránky. Vykreslí se jen pro služby s definovanými odkazy. */
export default function IndustryLinks({ service }: { service: string }) {
  const cfg = industryLinksByService[service];
  if (!cfg) return null;
  return (
    <section aria-label={cfg.heading} className="section-padding pt-0">
      <div className="max-w-5xl mx-auto">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-4">{cfg.heading}</p>
        <div className={`grid gap-3 ${cfg.items.length > 1 ? "md:grid-cols-2" : "md:max-w-xl"}`}>
          {cfg.items.map((it) => {
            const ind = industries[it.industry];
            return (
              <Link
                key={it.industry}
                to={ind.path}
                className="group flex items-start gap-4 rounded-xl border border-border bg-card px-5 py-4 hover:border-primary/40 transition-colors"
              >
                <IndustryIcon icon={ind.icon} className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="flex-1">
                  <span className="block font-medium text-foreground">{it.title}</span>
                  <span className="block text-sm text-muted-foreground leading-relaxed mt-1">{it.desc}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0 mt-1" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Krátký textový odkaz pro články a reference. */
export function IndustryInlineLink({ industry, text }: { industry: keyof typeof industries; text: string }) {
  const ind = industries[industry];
  return (
    <p className="text-sm text-muted-foreground">
      {text}{" "}
      <Link to={ind.path} className="text-foreground hover:text-primary underline underline-offset-4 inline-flex items-center gap-1">
        {ind.h1} <ArrowUpRight className="w-3.5 h-3.5" />
      </Link>
    </p>
  );
}
