// Languages and localized paths — safe to import anywhere (server and client).

export type Lang = "ro" | "en" | "it";
export const LANGS: Lang[] = ["ro", "en", "it"];
/** The languages with a path prefix (/en/…, /it/…); Romanian has none. */
type Foreign = Exclude<Lang, "ro">;
const FOREIGN: Foreign[] = ["en", "it"];

/** Pick the strings for a language from a { ro, en, it } dictionary. */
export const pick = <T,>(dict: Record<Lang, T>, lang: Lang): T => dict[lang];

// Romanian path prefix → its English and Italian path prefixes. Longest first.
const PATHS: [string, Record<Foreign, string>][] = [
  ["/evaluare-esalonare-anaf", { en: "/en/anaf-instalment-valuation", it: "/it/valutazione-rateizzazione-anaf" }],
  ["/politica-de-confidentialitate", { en: "/en/privacy-policy", it: "/it/informativa-privacy" }],
  ["/evaluare-bunuri-mobile", { en: "/en/movable-asset-valuation", it: "/it/valutazione-beni-mobili" }],
  ["/evaluare-pentru-impozitare", { en: "/en/tax-valuation", it: "/it/valutazione-fiscale" }],
  ["/termeni-si-conditii", { en: "/en/terms", it: "/it/termini" }],
  ["/politica-cookies", { en: "/en/cookie-policy", it: "/it/cookie-policy" }],
  ["/imobiliare", { en: "/en/properties", it: "/it/immobili" }],
  ["/comanda", { en: "/en/order", it: "/it/ordine" }],
  ["/client", { en: "/en/client", it: "/it/cliente" }],
];
/** The last segment of a listing's report page (/imobiliare/x/raport). */
const REPORT: Record<Lang, string> = { ro: "raport", en: "report", it: "rapporto" };

/** Localize a site path written in Romanian, e.g. localize("en", "/imobiliare/x/raport") → "/en/properties/x/report". */
export function localize(lang: Lang, path: string): string {
  if (lang === "ro" || !path.startsWith("/") || path.startsWith("/api/") || path.startsWith("/admin")) return path;
  const [base, hash = ""] = path.split("#");
  const h = hash ? `#${hash}` : "";
  if (base === "/" || base === "") return `/${lang}${h}`;
  for (const [ro, other] of PATHS) {
    if (base === ro || base.startsWith(ro + "/")) {
      const rest = base.slice(ro.length).replace(/\/raport$/, `/${REPORT[lang]}`);
      return other[lang] + rest + h;
    }
  }
  return base + h; // pages that exist only in Romanian
}

/** The language of a path, by its prefix. */
export const langOf = (path: string): Lang => FOREIGN.find((l) => path === `/${l}` || path.startsWith(`/${l}/`) || path.startsWith(`/${l}#`)) ?? "ro";

/** The Romanian path for any path on the site. */
export function toRomanian(path: string): string {
  const lang = langOf(path);
  if (lang === "ro") return path;
  const [base, hash = ""] = path.split("#");
  const h = hash ? `#${hash}` : "";
  if (base === `/${lang}` || base === `/${lang}/`) return `/${h}`;
  for (const [ro, other] of PATHS) {
    const p = other[lang];
    if (base === p || base.startsWith(p + "/")) return ro + base.slice(p.length).replace(new RegExp(`/${REPORT[lang]}$`), "/raport") + h;
  }
  return base.slice(3) + h;
}

/** Same page in another language. */
export const switchPath = (path: string, to: Lang) => localize(to, toRomanian(path));

/** The same page in every language, for `alternates.languages` (hreflang), from its Romanian path. */
export const alternatesOf = (roPath: string): Record<Lang, string> => ({ ro: roPath, en: localize("en", roPath), it: localize("it", roPath) });

export const numberLocale = (lang: Lang) => (lang === "en" ? "en-GB" : lang === "it" ? "it-IT" : "ro-RO");
/** The Open Graph locale of a language. */
export const ogLocale = (lang: Lang) => (lang === "en" ? "en_GB" : lang === "it" ? "it_IT" : "ro_RO");
/** A language read from a request (a form field, a query parameter): anything unknown is Romanian. */
export const asLang = (v: unknown): Lang => (v === "en" || v === "it" ? v : "ro");
