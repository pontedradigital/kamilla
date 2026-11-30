import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import Reveal from "@/components/Reveal";
import Transicao from "@/components/Transicao";
import Particulas from "@/components/Particulas";
import PWA from "@/components/PWA";
import { SITE } from "@/i18n/meta";
import "./globals.css";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  applicationName: "Kamilla Emilia",
  appleWebApp: { capable: true, title: "Kamilla Emilia", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  themeColor: "#130e12",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {children}
        <Reveal />
        <Transicao />
        <Particulas />
        <PWA />
      </body>
    </html>
  );
}
