import { Barlow, Barlow_Condensed, IBM_Plex_Mono } from "next/font/google";
import { makeLayout } from "@/kit/layout";
import { Footer, Header } from "./Chrome";
import { content } from "./content";

// Barlow, otoyol levhalarındaki yazılardan esinlenmiş bir aile: başlıklarda dar (Condensed) hali.
// latin-ext şart: ğ, ş, ı, İ gibi Türkçe harfler bu alt kümede.
const sans = Barlow({
  variable: "--font-barlow",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});
const display = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
});
// Dönem panosu ve plaka için eşit aralıklı yazı.
const mono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
});

export const layout = makeLayout({
  content,
  fontClass: `${sans.variable} ${display.variable} ${mono.variable}`,
  Header,
  Footer,
  description: (c) => c.hero.text,
  whatsappMessage: (c) => c.whatsappMessage,
});
