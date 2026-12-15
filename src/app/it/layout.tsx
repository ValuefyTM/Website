import type { Metadata, Viewport } from "next";
import { site } from "@/config/site";
import { LangProvider } from "@/i18n/client";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "VALUEFY | Valutazioni immobiliari",
  description:
    "Valutazioni di appartamenti, case, terreni, immobili commerciali e beni mobili, eseguite da una società autorizzata ANEVAR. Richiedi un preventivo in pochi minuti con VALUEFY.",
  openGraph: {
    siteName: "VALUEFY",
    title: "VALUEFY | Valutazioni immobiliari",
    description: "Valutazioni immobiliari. Semplici, rapide e professionali. Società autorizzata ANEVAR.",
    locale: "it_IT",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F2ECE0",
};

/** Root layout for the Italian site (/it/…). */
export default function ItalianLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body>
        <LangProvider lang="it">{children}</LangProvider>
      </body>
    </html>
  );
}
