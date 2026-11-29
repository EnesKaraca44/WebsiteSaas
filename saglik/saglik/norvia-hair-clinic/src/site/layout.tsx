import { Chakra_Petch, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { makeLayout } from "@/kit/layout";
import { Footer, Header } from "./Chrome";
import { content } from "./content";

// latin-ext şart: ğ, ş, ı, İ gibi Türkçe harfler bu alt kümede.
const display = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "700"],
});
const sans = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
});
const mono = IBM_Plex_Mono({
  variable: "--font-plexmono",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
});

export const layout = makeLayout({
  content,
  fontClass: `${display.variable} ${sans.variable} ${mono.variable}`,
  Header,
  Footer,
  description: (c) => c.hero.text,
  whatsappMessage: (c) => c.whatsappMessage,
});
