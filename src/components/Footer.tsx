import { Link } from "@tanstack/react-router";
import SectionLink from "@/components/SectionLink";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex flex-col md:flex-row md:items-baseline gap-x-4 gap-y-1">
          <p className="text-base font-semibold leading-none">
            NETMEDIO
          </p>
          <p className="text-xs text-muted-foreground">
            Digital growth partner od roku 2010 — Tomáš Hurych. © {new Date().getFullYear()}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <SectionLink section="sluzby" className="hover:text-foreground transition-colors">Služby</SectionLink>
          <Link to="/case-studies" className="hover:text-foreground transition-colors">Případové studie</Link>
          <SectionLink section="faq" className="hover:text-foreground transition-colors">FAQ</SectionLink>
          <Link to="/obory/zdravotnictvi" className="hover:text-foreground transition-colors">Marketing pro zdravotnictví</Link>
          <Link to="/obory/restaurace" className="hover:text-foreground transition-colors">Marketing pro restaurace</Link>
          <Link to="/navody" className="hover:text-foreground transition-colors">Návody</Link>
          <Link to="/zasady-ochrany-osobnich-udaju" className="hover:text-foreground transition-colors">Zásady ochrany osobních údajů</Link>
          <SectionLink section="kontakt" className="hover:text-foreground transition-colors">Kontakt</SectionLink>
        </div>
      </div>
    </footer>
  );
}
