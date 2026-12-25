import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import { Header } from "@/components/Header";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: { default: "DECAILLION: the daily DECA rarity game", template: "%s | DECAILLION" },
  description: "Daily DECA trivia where any right answer scores and rare answers score more. Dive for the ICDC glass.",
};

export const viewport: Viewport = { themeColor: "#060B19" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="rays" aria-hidden="true" />
        <Providers>
          <Header />
          <main className="mx-auto max-w-6xl px-4 pt-4 pb-16 sm:px-6">{children}</main>
          <footer className="mx-auto max-w-6xl px-4 pb-8 text-sm text-mist sm:px-6">
            A student-made study game. Not affiliated with or endorsed by DECA Inc.
          </footer>
        </Providers>
      </body>
    </html>
  );
}
