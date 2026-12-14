/**
 * Oborové specializace Netmedio.
 * Nový obor = nový záznam v `industries` + případné kontextové odkazy v `industryLinksByService`
 * + route soubor src/routes/obory.<slug>.tsx využívající IndustryPage.
 */

export type IndustryKey = "zdravotnictvi" | "restaurace";

export type ServiceTo =
  | "/sluzby/google-ads"
  | "/sluzby/sklik"
  | "/sluzby/meta-ads"
  | "/sluzby/tvorba-webu"
  | "/sluzby/vykonnostni-reklama"
  | "/sluzby/$slug";

export type ServiceLink = { label: string; desc: string; to: ServiceTo; params?: { slug: string } };

export type Industry = {
  key: IndustryKey;
  path: "/obory/zdravotnictvi" | "/obory/restaurace";
  /** Hodnota do dataLayer (industry) */
  trackingId: "healthcare" | "gastronomy";
  /** Hodnota do skrytého pole formuláře */
  formLabel: string;
  name: string;
  icon: "health" | "food";
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  claim: string;
  lead: string;
  helpTitle: string;
  help: { title: string; desc: string }[];
  services: ServiceLink[];
  extraService?: { label: string; desc: string };
  specificsTitle: string;
  specificsIntro: string;
  specifics: { title: string; desc: string }[];
  specificsNote?: string;
  project: { title: string; text: string; cta: string; url: string; domain: string };
  faq: { q: string; a: string }[];
};

const S = (slug: string) => ({ to: "/sluzby/$slug" as const, params: { slug } });

export const industries: Record<IndustryKey, Industry> = {
  zdravotnictvi: {
    key: "zdravotnictvi",
    path: "/obory/zdravotnictvi",
    trackingId: "healthcare",
    formLabel: "Zdravotnictví",
    name: "Zdravotnictví",
    icon: "health",
    title: "Marketing pro zdravotnictví, kliniky a ordinace | Netmedio",
    description:
      "Komplexní marketing zdravotnických zařízení. PPC reklama, SEO, moderní weby, marketingový management a znalost specifických reklamních omezení.",
    eyebrow: "Oborová specializace · Zdravotnictví",
    h1: "Marketing pro zdravotnictví, kliniky a ordinace",
    claim: "Zdravotnictví známe zevnitř. Nejen z reklamních účtů.",
    lead:
      "Pomáháme zdravotnickým zařízením získávat nové pacienty, rozvíjet jednotlivé specializace a budovat důvěryhodnou značku. Díky přibližně deseti letům zkušeností přímo ze zdravotnictví rozumíme provozu klinik, marketingové strategii, reklamním omezením i specifikům měření výsledků.",
    helpTitle: "Jak pomáháme zdravotnickým zařízením",
    help: [
      { title: "Pacienti podle kapacit", desc: "Kampaně řídíme podle toho, kde máte volné termíny. Když se ordinace naplní, rozpočet přesuneme jinam." },
      { title: "Samoplátecké výkony", desc: "Propagace estetických, preventivních a dalších výkonů hrazených pacientem, s důrazem na srozumitelnou a věcnou komunikaci." },
      { title: "Nové specializace a pracoviště", desc: "Představení nového oboru, lékaře nebo pracoviště lidem, kteří danou péči hledají ve vašem okolí." },
      { title: "Otevření ordinace", desc: "Web, profil v Mapách Google, lokální SEO a úvodní kampaně, aby o nové ordinaci pacienti věděli od prvního dne." },
      { title: "Důvěryhodnost a reputace", desc: "Práce s recenzemi, obsah webu a komunikace, která odpovídá odbornosti a citlivosti oboru." },
      { title: "Externí marketingový management", desc: "Převezmeme řízení marketingu jako externí partner: strategie, rozpočty, dodavatelé a vyhodnocování." },
      { title: "Nábor lékařů a personálu", desc: "Kampaně a kariérní stránky pro obsazení pozic lékařů, sester a dalšího zdravotnického personálu." },
    ],
    services: [
      { label: "Google Ads", desc: "Vyhledávání pacientů, kteří konkrétní péči aktivně hledají.", to: "/sluzby/google-ads" },
      { label: "Sklik", desc: "Oslovení pacientů ve vyhledávání Seznamu a na Firmy.cz.", to: "/sluzby/sklik" },
      { label: "Facebook a Instagram Ads", desc: "Budování povědomí a propagace výkonů v rámci pravidel platformy.", to: "/sluzby/meta-ads" },
      { label: "SEO a lokální SEO", desc: "Viditelnost ordinace ve vyhledávání a v Mapách Google.", ...S("seo-obsahovy-marketing") },
      { label: "Tvorba webových stránek", desc: "Přehledné weby klinik s jasnými informacemi pro pacienty.", to: "/sluzby/tvorba-webu" },
      { label: "Marketingová analytika", desc: "Měření poptávek a objednání s ohledem na citlivost údajů.", ...S("analytika-reporting") },
      { label: "AI a automatizace", desc: "Automatické zpracování poptávek a interních marketingových procesů.", ...S("ai-automatizace") },
      { label: "E-mail marketing", desc: "Informování stávajících pacientů o prevenci a novinkách.", ...S("email-marketing") },
    ],
    extraService: { label: "Strategické marketingové poradenství", desc: "Marketingová strategie, plánování rozpočtů a priorit jednotlivých specializací." },
    specificsTitle: "Specifika zdravotnického marketingu",
    specificsIntro:
      "Zdravotnický marketing má vlastní pravidla. Naší výhodou je, že s nimi pracujeme dlouhodobě a zohledňujeme je už při plánování kampaní a webu.",
    specifics: [
      { title: "Regulace zdravotnické reklamy", desc: "Reklama na zdravotní služby podléhá zákonným pravidlům. Komunikaci navrhujeme věcně, bez zavádějících slibů." },
      { title: "Léčiva a zdravotnické prostředky", desc: "Pro propagaci léčiv a zdravotnických prostředků platí přísnější pravidla, která je potřeba znát předem." },
      { title: "Omezení Google Ads a Meta Ads", desc: "Reklamní platformy mají pro zdravotnictví vlastní zásady, omezení cílení i ověřování inzerentů." },
      { title: "Ochrana citlivých údajů", desc: "Údaje o zdraví patří mezi zvlášť chráněné. Formuláře, měření i remarketing tomu přizpůsobujeme." },
      { title: "Měření konverzí", desc: "Ne každou akci je vhodné měřit a posílat platformám. Navrhujeme měření, které je užitečné a zároveň ohleduplné." },
    ],
    specificsNote:
      "Marketingové poradenství nenahrazuje právní služby. Soulad konkrétní komunikace s předpisy doporučujeme v citlivých případech ověřit s právníkem.",
    project: {
      title: "Zdravotnickému marketingu se věnujeme do hloubky.",
      text:
        "Pro zdravotnická zařízení jsme vytvořili samostatný odborný projekt Marketing zdravotnictví, který podrobně rozpracovává marketingové služby, regulaci reklamy, možnosti analytiky a specifika jednotlivých lékařských oborů.",
      cta: "Navštívit Marketing zdravotnictví",
      url: "https://marketing-zdravotnictvi.cz/",
      domain: "marketing-zdravotnictvi.cz",
    },
    faq: [
      { q: "Pracujete i s menšími ordinacemi, nebo jen s klinikami?", a: "S obojím. U samostatné ordinace často stačí kvalitní web, profil v Mapách Google a menší vyhledávací kampaň. U klinik s více obory řešíme i strategii a rozdělení rozpočtu." },
      { q: "Můžeme propagovat zdravotní služby přes Google Ads a Meta Ads?", a: "Ve většině případů ano, ale s omezeními. Platformy mají pro zdravotnictví vlastní zásady a některé typy cílení nebo remarketingu nejsou vhodné či povolené. S tím počítáme už při návrhu kampaní." },
      { q: "Zaručíte soulad reklamy se zákonem?", a: "Komunikaci navrhujeme s ohledem na regulaci zdravotnické reklamy a pravidla platforem. Nejsme ale advokátní kancelář a právní posouzení neposkytujeme. V citlivých případech doporučíme konzultaci s právníkem." },
      { q: "Jak měříte výsledky, když jde o citlivé údaje?", a: "Měříme obecné akce, jako je odeslání poptávky nebo klik na telefon, bez zdravotních informací. Nastavení přizpůsobujeme souhlasu s cookies a charakteru jednotlivých výkonů." },
      { q: "Můžete marketing převzít jako externí marketingový manažer?", a: "Ano. Kromě správy jednotlivých kanálů můžeme převzít plánování, rozpočty, koordinaci dodavatelů a pravidelné vyhodnocování." },
      { q: "Jaký je rozdíl mezi touto stránkou a webem Marketing zdravotnictví?", a: "Tady představujeme, jak Netmedio pomáhá zdravotnictví. Projekt Marketing zdravotnictví jde do hloubky: jednotlivé obory, regulace a analytika podrobně." },
    ],
  },
  restaurace: {
    key: "restaurace",
    path: "/obory/restaurace",
    trackingId: "gastronomy",
    formLabel: "Restaurace a gastronomie",
    name: "Restaurace",
    icon: "food",
    title: "Marketing pro restaurace a gastronomii | Netmedio",
    description:
      "Marketing restaurací, kaváren a gastronomických podniků. PPC reklama, sociální sítě, lokální SEO, webové stránky a podpora přímých rezervací.",
    eyebrow: "Oborová specializace · Gastronomie",
    h1: "Marketing pro restaurace a gastronomii",
    claim: "Více hostů. Více rezervací. Dlouhodobý rozvoj vašeho podniku.",
    lead:
      "Pomáháme restauracím a gastronomickým podnikům získávat nové hosty, zvyšovat počet přímých rezervací a budovat dlouhodobé vztahy se zákazníky. Propojujeme reklamní kampaně, moderní webové stránky, lokální marketing a automatizaci.",
    helpTitle: "Jak pomáháme gastronomickým podnikům",
    help: [
      { title: "Noví hosté", desc: "Oslovení lidí, kteří hledají restauraci ve vašem okolí právě teď." },
      { title: "Přímé rezervace", desc: "Rezervace přes váš web místo přes zprostředkovatele, s jasnou cestou od reklamy ke stolu." },
      { title: "Návštěvnost mimo špičku", desc: "Kampaně zaměřené na dny a časy, kdy máte volnou kapacitu." },
      { title: "Polední menu", desc: "Aktuální menu na webu, v Mapách Google i v reklamě pro lidi v okolí." },
      { title: "Gastronomické akce", desc: "Propagace degustací, tematických večerů a sezónních nabídek." },
      { title: "Firemní a soukromé akce", desc: "Získávání poptávek na firemní večírky, oslavy a pronájem prostor." },
      { title: "Reputace a recenze", desc: "Práce s hodnocením na Googlu a dalších platformách, které rozhodují o první návštěvě." },
      { title: "Opakované návštěvy", desc: "Newslettery a komunikace se stálými hosty, aby se vraceli." },
    ],
    services: [
      { label: "Google Ads", desc: "Reklama pro lidi, kteří hledají restauraci v okolí.", to: "/sluzby/google-ads" },
      { label: "Sklik", desc: "Viditelnost ve vyhledávání Seznamu a v Mapy.cz.", to: "/sluzby/sklik" },
      { label: "Facebook a Instagram Ads", desc: "Vizuální reklama na jídlo, prostředí a akce.", to: "/sluzby/meta-ads" },
      { label: "Lokální SEO a Google Maps", desc: "Lepší pozice ve vyhledávání a v mapách.", ...S("seo-obsahovy-marketing") },
      { label: "Moderní webové stránky", desc: "Rychlý mobilní web s menu a rezervací.", to: "/sluzby/tvorba-webu" },
      { label: "E-mail marketing", desc: "Newslettery o akcích a novinkách pro stálé hosty.", ...S("email-marketing") },
      { label: "Marketingová analytika", desc: "Měření rezervací, telefonátů a plánování trasy.", ...S("analytika-reporting") },
      { label: "AI a automatizace", desc: "Automatizace opakovaných marketingových úkolů.", ...S("ai-automatizace") },
    ],
    extraService: { label: "Rezervační systémy", desc: "Propojení webu s rezervačním systémem, který už používáte nebo který vám doporučíme." },
    specificsTitle: "Praktické využití technologií",
    specificsIntro: "Technologie mají v gastronomii šetřit čas a přivádět hosty. Tyto možnosti umíme navrhnout a realizovat:",
    specifics: [
      { title: "Aktualizace poledních menu", desc: "Jednoduchá správa menu na webu tak, aby jeho úprava zabrala pár minut." },
      { title: "Propojení s rezervačním systémem", desc: "Rezervace přímo z webu, s měřením toho, odkud hosté přišli." },
      { title: "Automatizace newsletterů", desc: "Pravidelné e-maily o menu a akcích bez ruční práce navíc." },
      { title: "Propagace akcí", desc: "Jedna akce, více kanálů: web, sociální sítě, e-mail a reklama." },
      { title: "Vyhodnocování rezervací", desc: "Přehled, které kampaně a kanály přivádějí rezervace." },
      { title: "Automatizace marketingových procesů", desc: "Napojení formulářů, poptávek akcí a e-mailů do jednoho postupu." },
    ],
    project: {
      title: "Marketing gastronomie do detailu.",
      text:
        "Pro restaurace a gastronomické podniky jsme vytvořili samostatný projekt Reklama restaurace, který se podrobně věnuje získávání hostů, rezervacím, reklamním kampaním a dlouhodobému rozvoji gastronomických podniků.",
      cta: "Navštívit Reklama restaurace",
      url: "https://www.reklama-restaurace.cz/",
      domain: "reklama-restaurace.cz",
    },
    faq: [
      { q: "Vyplatí se reklama i menší restauraci?", a: "Často ano, pokud je dobře geograficky zacílená. Menší podnik obvykle začíná profilem v Mapách Google, kvalitním webem a menší kampaní na lidi v okolí." },
      { q: "Můžete web propojit s naším rezervačním systémem?", a: "Ve většině případů ano. Web napojíme na rezervační systém, který používáte, a nastavíme měření rezervací." },
      { q: "Pomáháte i s poptávkami firemních akcí?", a: "Ano. Pro firemní večírky a soukromé akce připravíme samostatnou stránku a kampaně, které přivádějí poptávky." },
      { q: "Jak poznáme, že marketing přivádí hosty?", a: "Měříme rezervace z webu, kliknutí na telefon a plánování trasy. Nejde o přesný počet hostů u stolu, ale o spolehlivý obraz toho, co funguje." },
      { q: "Jaký je rozdíl mezi touto stránkou a webem Reklama restaurace?", a: "Tady představujeme, jak Netmedio pomáhá gastronomii. Projekt Reklama restaurace se oboru věnuje podrobněji." },
    ],
  },
};

export type IndustryLinkItem = { industry: IndustryKey; title: string; desc: string };

/** Kontextové odkazy na stránkách služeb. Klíč = slug služby. */
export const industryLinksByService: Record<string, { heading: string; items: IndustryLinkItem[] }> = {
  "vykonnostni-reklama": {
    heading: "Oborové specializace",
    items: [
      { industry: "zdravotnictvi", title: "PPC reklama pro zdravotnictví", desc: "Marketing klinik a ordinací se znalostí specifických reklamních omezení." },
      { industry: "restaurace", title: "PPC reklama pro restaurace", desc: "Získávání nových hostů, rezervací a podpora návštěvnosti gastronomických podniků." },
    ],
  },
  "google-ads": {
    heading: "Oborové specializace",
    items: [
      { industry: "zdravotnictvi", title: "Google Ads pro kliniky a ordinace", desc: "Kampaně v souladu se zásadami Google pro zdravotní péči." },
      { industry: "restaurace", title: "Google Ads pro restaurace", desc: "Lokální kampaně pro hosty, kteří hledají, kam jít jíst." },
    ],
  },
  sklik: {
    heading: "Oborové specializace",
    items: [
      { industry: "zdravotnictvi", title: "Sklik pro zdravotnická zařízení", desc: "Oslovení pacientů ve vyhledávání Seznamu a na Firmy.cz." },
      { industry: "restaurace", title: "Sklik pro restaurace", desc: "Viditelnost podniku v Seznamu a Mapy.cz pro hosty v okolí." },
    ],
  },
  "meta-ads": {
    heading: "Marketing přizpůsobený vašemu oboru",
    items: [
      { industry: "restaurace", title: "Facebook a Instagram pro restaurace", desc: "Vizuální reklama na jídlo, prostředí, menu a akce." },
      { industry: "zdravotnictvi", title: "Meta Ads pro zdravotnictví", desc: "Budování povědomí o klinice v mezích pravidel platformy." },
    ],
  },
  "seo-obsahovy-marketing": {
    heading: "Oborové specializace",
    items: [
      { industry: "zdravotnictvi", title: "SEO pro kliniky a ordinace", desc: "Lokální viditelnost a důvěryhodný obsah pro pacienty." },
      { industry: "restaurace", title: "Lokální SEO pro restaurace", desc: "Lepší pozice v Mapách Google a ve vyhledávání v okolí." },
    ],
  },
  "tvorba-webu": {
    heading: "Oborové specializace",
    items: [
      { industry: "zdravotnictvi", title: "Webové stránky pro kliniky a ordinace", desc: "Přehledné informace pro pacienty, lékaři, ceník a objednání." },
      { industry: "restaurace", title: "Webové stránky pro restaurace", desc: "Menu, rezervace a rychlé zobrazení na mobilu." },
    ],
  },
  "analytika-reporting": {
    heading: "Oborové specializace",
    items: [
      { industry: "zdravotnictvi", title: "Analytika ve zdravotnictví", desc: "Měření poptávek s ohledem na citlivé údaje a omezení konverzního měření." },
    ],
  },
  "ai-automatizace": {
    heading: "Marketing přizpůsobený vašemu oboru",
    items: [
      { industry: "restaurace", title: "Automatizace pro restaurace", desc: "Menu, newslettery a rezervace bez zbytečné ruční práce." },
      { industry: "zdravotnictvi", title: "Automatizace pro zdravotnická zařízení", desc: "Zpracování poptávek a interních marketingových procesů." },
    ],
  },
  "email-marketing": {
    heading: "Marketing přizpůsobený vašemu oboru",
    items: [
      { industry: "restaurace", title: "Newslettery pro restaurace", desc: "Akce, sezónní menu a pozvánky pro stálé hosty." },
      { industry: "zdravotnictvi", title: "E-mailing pro kliniky", desc: "Prevence a novinky pro stávající pacienty, věcně a s ohledem na soukromí." },
    ],
  },
};
