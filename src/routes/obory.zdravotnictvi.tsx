import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import IndustryPage, { industryHead } from "@/components/industry/IndustryPage";
import { industries } from "@/data/industries";
import tomasPhoto from "@/assets/tomas-hurych.jpg";

const ind = industries.zdravotnictvi;

const experience = [
  "Přibližně deset let zkušeností s marketingem zdravotnictví.",
  "Marketingový manažer Mediestetik od roku 2017.",
  "Profesní zkušenosti z Nemocnice Mělník a zdravotnické skupiny Mediterra.",
  "Online i offline marketing.",
  "Strategické řízení marketingu a plánování rozpočtů.",
  "Propagace jednotlivých lékařských specializací.",
  "Tiskové materiály a marketingové akce.",
  "Influencer marketing a barterové spolupráce.",
  "Znalost reklamních omezení a specifik konverzního měření.",
];

function Experience() {
  return (
    <section className="section-padding pt-0">
      <div className="max-w-5xl mx-auto rounded-2xl border border-border bg-card p-7 md:p-10 grid md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-start">
        <div className="flex flex-col items-center text-center">
          <img
            src={tomasPhoto}
            alt="Ing. Tomáš Hurych – marketing ve zdravotnictví"
            className="w-36 h-36 rounded-full object-cover border-2 border-primary/40"
            width={144}
            height={144}
            loading="lazy"
            decoding="async"
          />
          <p className="mt-4 font-semibold">Ing. Tomáš Hurych</p>
          <p className="text-xs text-muted-foreground mt-1">Zakladatel Netmedio</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-primary mb-4">Profesní zkušenosti</p>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">Marketing zdravotnictví z pozice uvnitř oboru</h2>
          <ul className="grid gap-3">
            {experience.map((e) => (
              <li key={e} className="flex gap-3 text-sm text-foreground/90">
                <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span className="leading-relaxed">{e}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-muted-foreground leading-relaxed">
            Jde o profesní zkušenosti Tomáše Hurycha, nikoli o přehled klientských zakázek Netmedio. Více v textech{" "}
            <Link to="/mediestetik" className="underline underline-offset-4 hover:text-foreground">Mediestetik</Link> a{" "}
            <Link to="/nemocnice-melnik" className="underline underline-offset-4 hover:text-foreground">Nemocnice Mělník</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}

export const Route = createFileRoute("/obory/zdravotnictvi")({
  head: () => industryHead(ind),
  component: () => <IndustryPage ind={ind} experience={<Experience />} />,
});
