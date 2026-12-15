import "@fontsource-variable/gabarito";
import "@fontsource-variable/instrument-sans";
import "./globals.css";

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { DemoBanner, Footer, Header } from "@/src/components/Frame";
import { studio } from "@/src/content/studio";

export const metadata: Metadata = {
  title: { default: `${studio.name}, ${studio.kind}`, template: `%s | ${studio.name}` },
  description:
    "Laser-Haarentfernung: Körperstellen auf der Figur wählen, Preis je Sitzung sehen, Beratung anfragen. Portfolio-Demo, kein offizieller Auftritt.",
  // A portfolio demo must not compete with the studio's own site in search results.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#2a1140" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <body>
        <a href="#inhalt" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-3">
          Zum Inhalt springen
        </a>
        <DemoBanner />
        <Header />
        <main id="inhalt">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
