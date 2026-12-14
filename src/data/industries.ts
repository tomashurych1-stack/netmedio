/**
 * Oborové specializace Netmedio.
 * Nový obor = nový záznam v `industries` + případné kontextové odkazy v `industryLinksByService`
 * + route soubor src/routes/obory.<slug>.tsx využívající IndustryPage.
 */

export type IndustryKey = "zdravotnictvi" | "restaurace" | "eshopy" | "bydleni" | "autoskoly" | "lokalniSluzby";

export type ServiceTo =
  | "/sluzby/google-ads"
  | "/sluzby/sklik"
  | "/sluzby/meta-ads"
  | "/sluzby/tvorba-webu"
  | "/sluzby/vykonnostni-reklama"
  | "/sluzby/produktove-srovnavace"
  | "/sluzby/$slug";

export type ServiceLink = { label: string; desc: string; to: ServiceTo; params?: { slug: string } };

export type Industry = {
  key: IndustryKey;
  path:
    | "/obory/zdravotnictvi"
    | "/obory/restaurace"
    | "/obory/e-shopy"
    | "/obory/bydleni-a-interiery"
    | "/obory/autoskoly"
    | "/obory/lokalni-sluzby";
  /** Hodnota do dataLayer (industry) */
  trackingId: "healthcare" | "gastronomy" | "ecommerce" | "home-interiors" | "driving-schools" | "local-services";
  /** Hodnota do skrytého pole formuláře */
  formLabel: string;
  name: string;
  icon: "health" | "food" | "shop" | "home" | "car" | "local";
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
  /** Praktické příklady využití marketingu v oboru (bez vymyšlených výsledků). */
  examples?: { title: string; desc: string }[];
  /** Pouze potvrzené reference zveřejněné na webu. */
  references?: { name: string; desc: string; quote?: string; author?: string }[];
  /** Externí specializovaný projekt – jen tam, kde existuje. */
  project?: { title: string; text: string; cta: string; url: string; domain: string };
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
  eshopy: {
    key: "eshopy",
    path: "/obory/e-shopy",
    trackingId: "ecommerce",
    formLabel: "E-shopy a e-commerce",
    name: "E-shopy",
    icon: "shop",
    title: "Marketing pro e-shopy | PPC, Merchant Center, feedy a analytika | Netmedio",
    description:
      "Marketing pro e-shopy: Google Ads a Performance Max, Merchant Center, produktové feedy, srovnávače, Meta Ads, řízení PNO a ROAS, SEO, e-mailing a měření nákupů.",
    eyebrow: "Oborová specializace · E-commerce",
    h1: "Marketing pro e-shopy a e-commerce",
    claim: "Ziskové objednávky místo drahého obratu.",
    lead:
      "U e-shopu rozhoduje marže, ne počet kliknutí. Propojujeme produktové kampaně, kvalitní feed, správné měření nákupů a práci se stávajícími zákazníky tak, aby reklama přiváděla objednávky, které se vám vyplatí, a e-shop mohl dlouhodobě růst.",
    helpTitle: "S čím e-shopům pomáháme",
    help: [
      { title: "Řízení podle PNO a ROAS", desc: "Nastavíme cílové PNO podle marží jednotlivých kategorií. Kampaně pak řídíme podle toho, co skutečně vydělává, ne podle celkového obratu." },
      { title: "Produktový feed v pořádku", desc: "Názvy, kategorie, varianty, dostupnost a ceny. Chyby ve feedu jsou nejčastější důvod, proč produktové kampaně nefungují." },
      { title: "Merchant Center bez zamítnutí", desc: "Řešíme pozastavené účty, zamítnuté produkty, ověření webu a pravidla pro dopravu a vrácení zboží." },
      { title: "Bestsellery i dlouhý chvost", desc: "Rozdělujeme produkty podle výkonu, aby rozpočet nespotřebovalo pár drahých položek a ostatní sortiment se neztratil." },
      { title: "Sezóna a akce", desc: "Black Friday, Vánoce, výprodeje. Rozpočty a kampaně připravujeme s předstihem a po sezóně je zase zklidníme." },
      { title: "Opakované nákupy", desc: "E-mailové automatizace, opuštěný košík a péče o zákazníky, kteří už jednou nakoupili. Druhý nákup bývá nejlevnější." },
    ],
    services: [
      { label: "Google Ads a Performance Max", desc: "Nákupní kampaně, vyhledávání a PMax řízené podle marže.", to: "/sluzby/google-ads" },
      { label: "Produktové srovnávače", desc: "Heureka, Zboží.cz a Google Shopping s kontrolou nákladů.", to: "/sluzby/produktove-srovnavace" },
      { label: "Meta Ads", desc: "Dynamické produktové reklamy a remarketing katalogu.", to: "/sluzby/meta-ads" },
      { label: "Sklik", desc: "Zboží.cz a produktové kampaně v síti Seznamu.", to: "/sluzby/sklik" },
      { label: "Marketingová analytika", desc: "GA4, měření nákupů, Consent Mode a server-side tracking.", ...S("analytika-reporting") },
      { label: "E-mail marketing", desc: "Automatizace, opuštěný košík a newslettery.", ...S("email-marketing") },
      { label: "SEO", desc: "Kategorie a produkty dohledatelné i bez placené reklamy.", ...S("seo-obsahovy-marketing") },
      { label: "AI a automatizace", desc: "Úprava feedů, popisků a opakovaných reportů.", ...S("ai-automatizace") },
    ],
    specificsTitle: "Na čem v e-commerce záleží",
    specificsIntro: "Několik věcí, které u e-shopů kontrolujeme jako první, protože nejčastěji rozhodují o výsledku kampaní:",
    specifics: [
      { title: "Správně měřené nákupy", desc: "Hodnota objednávky bez DPH a dopravy, deduplikace a ověření, že čísla v reklamních systémech odpovídají e-shopu." },
      { title: "Souhlas s cookies a Consent Mode", desc: "Bez správně nastaveného souhlasu přicházíte o část dat, ze kterých se kampaně učí." },
      { title: "Struktura feedu", desc: "Kvalitní názvy a atributy produktů ovlivňují, pro jaké dotazy se reklama zobrazí." },
      { title: "Marže a sortiment", desc: "Stejné PNO pro celý e-shop zřídka dává smysl. Kategorie s nízkou marží potřebují jiný přístup." },
      { title: "Rychlost a košík", desc: "Pomalý web nebo složitá pokladna snižují výkon i dobře nastavené reklamy." },
      { title: "Noví vs. vracející se zákazníci", desc: "Rozlišujeme, kolik stojí nový zákazník a kolik opakovaný nákup." },
    ],
    examples: [
      { title: "Rozdělení Performance Max", desc: "Samostatné kampaně pro bestsellery, produkty s vysokou marží a zbytek sortimentu, každá s vlastním cílem návratnosti." },
      { title: "Úklid feedu před sezónou", desc: "Oprava názvů a kategorií, vyřazení neprodejných položek a doplnění dostupnosti ještě před zvýšením rozpočtů." },
      { title: "Opuštěný košík", desc: "Série automatických e-mailů pro zákazníky, kteří odešli před dokončením objednávky." },
      { title: "Kontrola měření", desc: "Porovnání objednávek v e-shopu, GA4 a Google Ads, aby se kampaně optimalizovaly podle správných dat." },
    ],
    references: [
      { name: "Vancl Sport", desc: "Marketingová spolupráce pro e-shop se sportovním vybavením." },
    ],
    faq: [
      { q: "Jaké PNO je pro e-shop správné?", a: "Neexistuje jedno číslo. Záleží na marži, průměrné objednávce a tom, jestli zákazník nakupuje opakovaně. Cílové PNO proto počítáme z vašich čísel a obvykle jinak pro různé kategorie." },
      { q: "Vyplatí se Performance Max?", a: "Pro většinu e-shopů s kvalitním feedem a funkčním měřením ano. Potřebuje ale rozumnou strukturu a kontrolu, jinak může utrácet za produkty nebo publikum, které vám nic nepřinese." },
      { q: "Řešíte i zamítnuté produkty v Merchant Center?", a: "Ano. Projdeme diagnostiku, opravíme feed nebo údaje na webu a pomůžeme s ověřením a odvoláním." },
      { q: "Má smysl být na Heurece i na Zboží.cz?", a: "Často ano, ale každý srovnávač má jiné publikum i náklady. Doporučujeme začít tam, kde se vaše kategorie prodává nejlépe, a výsledky průběžně porovnávat." },
      { q: "Pracujete se Shoptetem, WooCommerce nebo jiným systémem?", a: "Ano. Feed i měření nastavujeme podle platformy, kterou používáte. U vlastních řešení se domluvíme s vaším vývojářem." },
      { q: "Kolik stojí správa kampaní pro e-shop?", a: "Správa jednoho reklamního systému začíná od 4 000 Kč měsíčně, kombinovaná správa více systémů od 7 000 Kč měsíčně. Reklamní rozpočet se hradí zvlášť přímo platformám." },
    ],
  },
  bydleni: {
    key: "bydleni",
    path: "/obory/bydleni-a-interiery",
    trackingId: "home-interiors",
    formLabel: "Bydlení a interiéry",
    name: "Bydlení a interiéry",
    icon: "home",
    title: "Marketing pro bydlení a interiéry | Žaluzie, záclony, nábytek | Netmedio",
    description:
      "Marketing pro firmy z oboru bydlení: žaluzie a stínicí technika, záclony a závěsy, nábytek a interiéry. Lokální PPC, Meta Ads, realizace, landing pages a měření poptávek.",
    eyebrow: "Oborová specializace · Bydlení a interiéry",
    h1: "Marketing pro bydlení a interiéry",
    claim: "Poptávky od lidí, kteří opravdu řeší svůj domov.",
    lead:
      "Zákazník u žaluzií, záclon nebo nábytku nekupuje na první kliknutí. Porovnává, inspiruje se realizacemi a nakonec chce zaměření nebo nabídku. Pomáháme firmám z oboru bydlení přivádět relevantní poptávky z regionu, kde skutečně působí, a ukázat jejich práci tak, aby si je zákazník vybral.",
    helpTitle: "Jak pomáháme firmám z oboru bydlení",
    help: [
      { title: "Relevantní poptávky", desc: "Cílíme na lidi, kteří řeší konkrétní produkt a montáž, ne na náhodné hledání inspirace bez úmyslu nakoupit." },
      { title: "Lokální kampaně podle působnosti", desc: "Reklama jen v oblasti, kam jezdíte zaměřovat a montovat. Žádné poptávky z druhého konce republiky." },
      { title: "Realizace jako hlavní argument", desc: "Fotky hotových interiérů a oken prodávají lépe než katalog. Pomáháme je správně ukázat na webu i v reklamě." },
      { title: "Poptávkové landing pages", desc: "Samostatné stránky pro žaluzie, rolety, záclony nebo nábytek na míru s jasným formulářem nebo objednáním zaměření." },
      { title: "Sezónnost oboru", desc: "Stínicí technika má jiné období než bytový textil. Rozpočty plánujeme podle toho, kdy lidé nakupují." },
      { title: "Showroom i online", desc: "Propojujeme návštěvy prodejny, telefonáty a online poptávky do jednoho přehledu." },
    ],
    services: [
      { label: "Google Ads", desc: "Vyhledávání typu „žaluzie na míru Praha“ s lokálním cílením.", to: "/sluzby/google-ads" },
      { label: "Sklik", desc: "Viditelnost ve vyhledávání Seznamu a na Firmy.cz.", to: "/sluzby/sklik" },
      { label: "Facebook a Instagram Ads", desc: "Vizuální reklama s realizacemi a inspirací.", to: "/sluzby/meta-ads" },
      { label: "Tvorba webových stránek", desc: "Web s galerií realizací a poptávkovým formulářem.", to: "/sluzby/tvorba-webu" },
      { label: "Marketingová analytika", desc: "Měření formulářů, telefonátů a kliků na kontakt.", ...S("analytika-reporting") },
      { label: "SEO a lokální SEO", desc: "Viditelnost v Mapách Google a pro hledání v regionu.", ...S("seo-obsahovy-marketing") },
    ],
    specificsTitle: "Specifika marketingu v bydlení",
    specificsIntro: "Obor bydlení má delší rozhodování a vysokou roli vizuálu. S tím počítáme v kampaních, na webu i v měření:",
    specifics: [
      { title: "Delší rozhodování zákazníka", desc: "Mezi první návštěvou a poptávkou často uplynou dny. Remarketing a připomenutí realizací pomáhají, aby se zákazník vrátil." },
      { title: "Měření telefonátů", desc: "Velká část zákazníků raději zavolá. Měříme kliky na telefon a podle možností i hovory z reklamy." },
      { title: "Kvalita poptávky", desc: "Vyhodnocujeme nejen počet formulářů, ale i to, které vedly k zaměření a zakázce." },
      { title: "Fotky a videa realizací", desc: "Kvalitní vizuál je pro Meta Ads i web zásadní. Poradíme, co a jak fotit." },
      { title: "Oblast působnosti", desc: "Cílení přizpůsobujeme tomu, kam reálně dojedete na zaměření a montáž." },
    ],
    examples: [
      { title: "Kampaň podle typu produktu", desc: "Oddělené sestavy pro venkovní žaluzie, interiérové rolety a sítě proti hmyzu, každá s vlastní landing page." },
      { title: "Galerie realizací v reklamě", desc: "Karuselová reklama na Instagramu s fotkami hotových interiérů a odkazem na poptávku." },
      { title: "Objednání zaměření", desc: "Jednoduchý formulář s výběrem produktu a lokality, který zkrátí cestu od zájmu k návštěvě technika." },
      { title: "Sezónní kampaň stínění", desc: "Navýšení rozpočtu před létem, kdy lidé začínají řešit přehřívání bytu." },
    ],
    references: [
      { name: "MM Žaluzie", desc: "Marketingová spolupráce v oboru stínicí techniky." },
      { name: "Dekorstudio", desc: "Dlouhodobá marketingová spolupráce.", quote: "Jsme velmi vděční a děkujeme Tomášovi za kvalitní spolupráci, která má výsledky. Vždy rychlé reakce, velká ochota a příjemná komunikace s lidským přístupem.", author: "Veronika M., Dekorstudio" },
    ],
    faq: [
      { q: "Funguje online reklama i pro firmy, které prodávají hlavně v showroomu?", a: "Ano. Reklama přivede zákazníka na web, kde se seznámí s realizacemi, a následně zavolá nebo přijde do prodejny. Proto měříme i telefonáty a plánování trasy, nejen formuláře." },
      { q: "Je lepší Google Ads, nebo Facebook a Instagram?", a: "Obvykle obojí s jinou rolí. Google zachytí lidi, kteří produkt aktivně hledají. Facebook a Instagram pomáhají ukázat realizace a oslovit lidi, kteří zařizování teprve plánují." },
      { q: "Můžeme cílit jen na náš region?", a: "Ano, to je u montážních firem základ. Nastavíme oblast podle toho, kam jezdíte zaměřovat." },
      { q: "Nemáme kvalitní fotky realizací. Vadí to?", a: "Začít se dá i bez nich, ale vlastní fotky výrazně pomáhají. Poradíme, jak je jednoduše pořizovat při každé zakázce." },
      { q: "Kolik stojí správa kampaní?", a: "Správa jednoho reklamního systému začíná od 4 000 Kč měsíčně, kombinovaná správa více systémů od 7 000 Kč měsíčně. Reklamní rozpočet se hradí zvlášť přímo platformám." },
    ],
  },
  autoskoly: {
    key: "autoskoly",
    path: "/obory/autoskoly",
    trackingId: "driving-schools",
    formLabel: "Autoškoly",
    name: "Autoškoly",
    icon: "car",
    title: "Marketing a reklama pro autoškoly | Více přihlášek žáků | Netmedio",
    description:
      "Marketing pro autoškoly: lokální Google Ads a Sklik, Mapy Google, web s online přihláškou, propagace skupin oprávnění a kondičních jízd a měření odeslaných přihlášek.",
    eyebrow: "Oborová specializace · Autoškoly",
    h1: "Marketing a reklama pro autoškoly",
    claim: "Plný kurz z vašeho okolí. Bez zbytečného rozpočtu.",
    lead:
      "Žák si autoškolu vybírá rychle a lokálně: podle vzdálenosti, ceny, recenzí a toho, jak snadno se přihlásí. Pomáháme autoškolám být vidět ve správnou chvíli, srozumitelně představit kurzy a z webu udělat místo, kde se lidé rovnou přihlásí.",
    helpTitle: "Jak pomáháme autoškolám",
    help: [
      { title: "Noví žáci z okolí", desc: "Kampaně cílené na čtvrti a obce, odkud k vám žáci reálně dojíždějí." },
      { title: "Jednotlivé skupiny oprávnění", desc: "Samostatná propagace skupin B, A, C nebo T, každá s vlastním publikem, sezónou i landing page." },
      { title: "Kondiční jízdy", desc: "Nabídka pro řidiče, kteří mají průkaz, ale potřebují znovu získat jistotu za volantem." },
      { title: "Online přihláška", desc: "Jednoduchý formulář na mobilu. Čím méně kroků, tím víc dokončených přihlášek." },
      { title: "Mapy Google a recenze", desc: "Úplný profil, fotky, aktuální informace a práce s hodnocením, podle kterého se žáci rozhodují." },
      { title: "Sezónní kampaně", desc: "Jaro, prázdniny a období maturit. Rozpočet navyšujeme, když se lidé hlásí nejvíc." },
    ],
    services: [
      { label: "Google Ads", desc: "Lokální kampaně na hledání typu „autoškola + město“.", to: "/sluzby/google-ads" },
      { label: "Sklik", desc: "Vyhledávání na Seznamu a profil na Firmy.cz.", to: "/sluzby/sklik" },
      { label: "Lokální SEO a Mapy Google", desc: "Viditelnost v mapách a místním vyhledávání.", ...S("seo-obsahovy-marketing") },
      { label: "Webové stránky autoškoly", desc: "Přehled kurzů, cen a online přihláška.", to: "/sluzby/tvorba-webu" },
      { label: "Facebook a Instagram Ads", desc: "Oslovení mladých lidí a rodičů v okolí.", to: "/sluzby/meta-ads" },
      { label: "Měření přihlášek", desc: "Měříme skutečně odeslané přihlášky a telefonáty.", ...S("analytika-reporting") },
    ],
    specificsTitle: "Na co si dát u autoškol pozor",
    specificsIntro: "Marketing autoškoly je lokální a sezónní. Několik věcí, které rozhodují o tom, jestli se reklama promění v přihlášky:",
    specifics: [
      { title: "Měření skutečné přihlášky", desc: "Za konverzi počítáme odeslanou přihlášku nebo telefonát, ne návštěvu stránky s ceníkem." },
      { title: "Přesné lokální cílení", desc: "Žák jezdí do autoškoly blízko domova nebo školy. Široké cílení zbytečně spotřebuje rozpočet." },
      { title: "Cena a co obsahuje", desc: "Srozumitelný ceník a jasně popsaný kurz snižují počet dotazů a zvyšují počet přihlášek." },
      { title: "Mladší publikum a rodiče", desc: "O kurzu často rozhoduje i rodič. Komunikace na webu i v reklamě s tím počítá." },
      { title: "Kapacita kurzů", desc: "Když je termín plný, kampaně ztlumíme nebo přesměrujeme na další termín." },
    ],
    examples: [
      { title: "Kampaň na skupinu B před létem", desc: "Navýšení rozpočtu na jaře pro studenty, kteří chtějí mít řidičák do konce prázdnin." },
      { title: "Samostatná stránka kondičních jízd", desc: "Jiné publikum, jiné obavy: landing page pro řidiče po delší pauze s možností rychlé rezervace." },
      { title: "Přihláška na dva kroky", desc: "Mobilní formulář se základními údaji a výběrem kurzu, zbytek se doladí telefonicky." },
      { title: "Profil v Mapách Google", desc: "Aktuální fotky vozů a učebny, otevírací doba a pravidelné odpovědi na recenze." },
    ],
    references: [
      { name: "Autoškola Letná", desc: "Marketingová spolupráce pro autoškolu v Praze." },
    ],
    faq: [
      { q: "Vyplatí se placená reklama i menší autoškole?", a: "Ano, pokud je dobře lokálně zacílená. Menší autoškola obvykle začíná profilem v Mapách Google, srozumitelným webem a menší vyhledávací kampaní." },
      { q: "Můžete propagovat jen konkrétní skupinu, třeba motorky?", a: "Ano. Každou skupinu oprávnění můžeme propagovat samostatně a v jiném období, podle toho, kde máte volnou kapacitu." },
      { q: "Pomůžete nám i s webem a online přihláškou?", a: "Ano. Navrhneme web s přehledem kurzů, cen a jednoduchou přihláškou a nastavíme měření odeslání." },
      { q: "Jak poznáme, že reklama funguje?", a: "Měříme odeslané přihlášky a kliky na telefon z jednotlivých kampaní. Ideálně je porovnáváme s tím, kolik žáků se skutečně zapsalo." },
      { q: "Kolik stojí správa kampaní?", a: "Správa jednoho reklamního systému začíná od 4 000 Kč měsíčně, kombinovaná správa více systémů od 7 000 Kč měsíčně. Reklamní rozpočet se hradí zvlášť přímo platformám." },
    ],
  },
  lokalniSluzby: {
    key: "lokalniSluzby",
    path: "/obory/lokalni-sluzby",
    trackingId: "local-services",
    formLabel: "Lokální služby",
    name: "Lokální služby",
    icon: "local",
    title: "Marketing pro lokální služby a podnikatele | Google Maps, PPC, weby | Netmedio",
    description:
      "Marketing pro kadeřnictví, barbershopy, kosmetické salony, řemeslníky a fitness. Google Business Profile, lokální SEO a PPC, recenze, rezervace a moderní weby.",
    eyebrow: "Oborová specializace · Lokální služby",
    h1: "Marketing pro lokální služby a podnikatele",
    claim: "Plný diář a dobré jméno ve vašem okolí.",
    lead:
      "Kadeřnictví, salon, řemeslník nebo fitness: zákazníci vás hledají v telefonu, v mapách a v recenzích, obvykle pár ulic od vás. Pomáháme lokálním podnikatelům být vidět právě tam, kde se lidé rozhodují, a usnadnit jim rezervaci nebo poptávku.",
    helpTitle: "Jak pomáháme lokálním podnikatelům",
    help: [
      { title: "Google Business Profile", desc: "Úplný a aktuální profil v Mapách Google je pro lokální služby často nejdůležitější marketingový nástroj." },
      { title: "Rezervace a poptávky", desc: "Online rezervace pro salony a barbershopy, poptávkový formulář pro řemeslníky. Bez zbytečných kroků." },
      { title: "Recenze a reputace", desc: "Jak o recenze žádat, jak na ně odpovídat a jak pracovat i s těmi negativními." },
      { title: "Lokální PPC reklama", desc: "Kampaně v okruhu několika kilometrů, zaměřené na lidi, kteří službu hledají právě teď." },
      { title: "Volné termíny", desc: "Propagace služeb v časech, kdy máte volno, a nových služeb, které chcete rozjet." },
      { title: "Moderní web", desc: "Rychlý web s ceníkem, ukázkami práce a kontaktem, který funguje hlavně na mobilu." },
    ],
    services: [
      { label: "Lokální SEO a Google Business Profile", desc: "Lepší pozice v mapách a místním vyhledávání.", ...S("seo-obsahovy-marketing") },
      { label: "Google Ads", desc: "Reklama v okolí pro lidi, kteří službu hledají.", to: "/sluzby/google-ads" },
      { label: "Facebook a Instagram Ads", desc: "Ukázky práce, proměny a nabídky pro lidi z okolí.", to: "/sluzby/meta-ads" },
      { label: "Weby a rezervační systémy", desc: "Web s ceníkem a napojenou online rezervací.", to: "/sluzby/tvorba-webu" },
      { label: "Sklik", desc: "Viditelnost na Seznamu a v Mapy.cz.", to: "/sluzby/sklik" },
      { label: "E-mail marketing", desc: "Připomenutí termínů a novinky pro stálé zákazníky.", ...S("email-marketing") },
    ],
    specificsTitle: "Lokální marketing v praxi",
    specificsIntro: "U místních služeb rozhodují detaily, které velké kampaně často přehlížejí:",
    specifics: [
      { title: "Malý okruh, vysoký úmysl", desc: "Zákazník hledá službu poblíž a obvykle se rozhoduje rychle. Cílení i rozpočet tomu přizpůsobujeme." },
      { title: "Recenze rozhodují", desc: "Počet a aktuálnost hodnocení ovlivňují pozici v mapách i rozhodnutí zákazníka." },
      { title: "Rezervace na mobilu", desc: "Většina rezervací vzniká v telefonu. Každý krok navíc znamená ztracené zákazníky." },
      { title: "Vizuál práce", desc: "Ukázky střihů, ošetření nebo hotových zakázek jsou nejsilnější argument." },
      { title: "Měření telefonátů a rezervací", desc: "Měříme, odkud přicházejí rezervace a hovory, abyste věděli, co se vyplatí." },
    ],
    examples: [
      { title: "Barbershop s online rezervací", desc: "Web s ceníkem, galerií střihů a napojeným rezervačním systémem, propagovaný v okolí provozovny." },
      { title: "Řemeslník a poptávky z regionu", desc: "Vyhledávací kampaň na konkrétní práce v několika obcích a formulář s možností přiložit fotku." },
      { title: "Salon a volné termíny", desc: "Reklama na Instagramu v časech, kdy je diář méně plný, s odkazem přímo na rezervaci." },
      { title: "Systematická práce s recenzemi", desc: "Jednoduchý postup, jak po návštěvě požádat o hodnocení a jak na recenze odpovídat." },
    ],
    references: [
      { name: "Elevate Barber", desc: "Marketingová spolupráce pro barbershop." },
      { name: "KMGHair", desc: "Marketingová spolupráce v oboru kadeřnictví.", quote: "Tomáš je člověk na správném místě, který marketingu opravdu rozumí. Určitě chci dlouhodobou spolupráci — dobrého marketéra je dnes těžké najít.", author: "Marie M., KMGHair" },
      { name: "Masaze-Praha2-Rehabilitace.cz", desc: "Web pro masážní a rehabilitační služby." },
    ],
    faq: [
      { q: "Potřebuju jako malý podnikatel placenou reklamu?", a: "Ne vždy. Často je lepší začít kvalitním profilem v Mapách Google, recenzemi a jednoduchým webem. Placenou reklamu přidáme, když chcete růst rychleji nebo zaplnit volné termíny." },
      { q: "Pomůžete s výběrem rezervačního systému?", a: "Ano. Doporučíme řešení podle typu služby a napojíme ho na web včetně měření rezervací." },
      { q: "Jak získat víc recenzí na Googlu?", a: "Nejlépe pravidelně a přirozeně: požádat spokojené zákazníky hned po návštěvě a usnadnit jim to odkazem. Recenze nikdy nekupujeme ani nepodvrhujeme." },
      { q: "Pracujete i s řemeslníky bez webu?", a: "Ano. Můžeme začít profilem v Mapách Google a jednoduchou landing page a web postupně rozšiřovat." },
      { q: "Kolik stojí správa kampaní?", a: "Správa jednoho reklamního systému začíná od 4 000 Kč měsíčně, kombinovaná správa více systémů od 7 000 Kč měsíčně. Reklamní rozpočet se hradí zvlášť přímo platformám." },
    ],
  },

};

export type IndustryLinkItem = { industry: IndustryKey; title: string; desc: string };

/** Kontextové odkazy na stránkách služeb (2–4 nejrelevantnější obory). Klíč = slug služby. */
export const industryLinksByService: Record<string, { heading: string; items: IndustryLinkItem[] }> = {
  "vykonnostni-reklama": {
    heading: "Oborové specializace",
    items: [
      { industry: "eshopy", title: "PPC pro e-shopy", desc: "Produktové kampaně, feedy a řízení podle PNO a ROAS." },
      { industry: "zdravotnictvi", title: "PPC reklama pro zdravotnictví", desc: "Marketing klinik a ordinací se znalostí specifických reklamních omezení." },
      { industry: "restaurace", title: "PPC reklama pro restaurace", desc: "Získávání nových hostů, rezervací a podpora návštěvnosti gastronomických podniků." },
      { industry: "bydleni", title: "PPC pro bydlení a interiéry", desc: "Lokální kampaně a poptávky na žaluzie, záclony a nábytek." },
      { industry: "autoskoly", title: "PPC pro autoškoly", desc: "Lokální kampaně pro nové žáky a jednotlivé kurzy." },
      { industry: "lokalniSluzby", title: "PPC pro lokální služby", desc: "Poptávky a rezervace pro salony, řemeslníky a služby v okolí." },
    ],
  },
  "google-ads": {
    heading: "Oborové specializace",
    items: [
      { industry: "zdravotnictvi", title: "Google Ads pro kliniky a ordinace", desc: "Kampaně v souladu se zásadami Google pro zdravotní péči." },
      { industry: "eshopy", title: "Google Ads pro e-shopy", desc: "Performance Max, Merchant Center a řízení podle marže." },
      { industry: "autoskoly", title: "Google Ads pro autoškoly", desc: "Lokální kampaně pro nové žáky a jednotlivé kurzy." },
      { industry: "bydleni", title: "Google Ads pro bydlení a interiéry", desc: "Poptávky na stínicí techniku, textil a nábytek z vašeho regionu." },
    ],
  },
  sklik: {
    heading: "Oborové specializace",
    items: [
      { industry: "zdravotnictvi", title: "Sklik pro zdravotnická zařízení", desc: "Oslovení pacientů ve vyhledávání Seznamu a na Firmy.cz." },
      { industry: "restaurace", title: "Sklik pro restaurace", desc: "Viditelnost podniku v Seznamu a Mapy.cz pro hosty v okolí." },
      { industry: "autoskoly", title: "Sklik pro autoškoly", desc: "Žáci z okolí, kteří hledají autoškolu na Seznamu." },
      { industry: "lokalniSluzby", title: "Sklik pro lokální služby", desc: "Salony, řemeslníci a služby v Mapy.cz a na Firmy.cz." },
    ],
  },
  "meta-ads": {
    heading: "Marketing přizpůsobený vašemu oboru",
    items: [
      { industry: "restaurace", title: "Facebook a Instagram pro restaurace", desc: "Vizuální reklama na jídlo, prostředí, menu a akce." },
      { industry: "eshopy", title: "Meta Ads pro e-shopy", desc: "Dynamické produktové reklamy a remarketing katalogu." },
      { industry: "bydleni", title: "Meta Ads pro bydlení a interiéry", desc: "Realizace a inspirace pro lidi, kteří zařizují domov." },
      { industry: "zdravotnictvi", title: "Meta Ads pro zdravotnictví", desc: "Budování povědomí o klinice v mezích pravidel platformy." },
    ],
  },
  "produktove-srovnavace": {
    heading: "Oborové specializace",
    items: [
      { industry: "eshopy", title: "Marketing pro e-shopy", desc: "Srovnávače jako součást celého e-commerce marketingu." },
    ],
  },
  "seo-obsahovy-marketing": {
    heading: "Oborové specializace",
    items: [
      { industry: "lokalniSluzby", title: "Lokální SEO pro služby", desc: "Google Business Profile, recenze a místní vyhledávání." },
      { industry: "zdravotnictvi", title: "SEO pro kliniky a ordinace", desc: "Lokální viditelnost a důvěryhodný obsah pro pacienty." },
      { industry: "eshopy", title: "SEO pro e-shopy", desc: "Kategorie a produkty dohledatelné i bez placené reklamy." },
    ],
  },
  "tvorba-webu": {
    heading: "Oborové specializace",
    items: [
      { industry: "zdravotnictvi", title: "Webové stránky pro kliniky a ordinace", desc: "Přehledné informace pro pacienty, lékaři, ceník a objednání." },
      { industry: "restaurace", title: "Webové stránky pro restaurace", desc: "Menu, rezervace a rychlé zobrazení na mobilu." },
      { industry: "autoskoly", title: "Weby pro autoškoly", desc: "Přehled kurzů, ceník a online přihláška." },
      { industry: "lokalniSluzby", title: "Weby pro lokální služby", desc: "Ceník, ukázky práce a napojená online rezervace." },
    ],
  },
  "analytika-reporting": {
    heading: "Oborové specializace",
    items: [
      { industry: "zdravotnictvi", title: "Analytika ve zdravotnictví", desc: "Měření poptávek s ohledem na citlivé údaje a omezení konverzního měření." },
      { industry: "eshopy", title: "Analytika pro e-commerce", desc: "Správné měření nákupů, hodnoty objednávek a návratnosti." },
    ],
  },
  "ai-automatizace": {
    heading: "Marketing přizpůsobený vašemu oboru",
    items: [
      { industry: "restaurace", title: "Automatizace pro restaurace", desc: "Menu, newslettery a rezervace bez zbytečné ruční práce." },
      { industry: "zdravotnictvi", title: "Automatizace pro zdravotnická zařízení", desc: "Zpracování poptávek a interních marketingových procesů." },
      { industry: "eshopy", title: "Automatizace pro e-shopy", desc: "Feedy, popisky produktů a opakované reporty." },
    ],
  },
  "email-marketing": {
    heading: "Marketing přizpůsobený vašemu oboru",
    items: [
      { industry: "restaurace", title: "Newslettery pro restaurace", desc: "Akce, sezónní menu a pozvánky pro stálé hosty." },
      { industry: "eshopy", title: "E-mailing pro e-shopy", desc: "Opuštěný košík, automatizace a opakované nákupy." },
    ],
  },
};
