import { Libre_Caslon_Text, Source_Sans_3 } from "next/font/google";
import { makeLayout } from "@/kit/layout";
import { Footer, Header } from "./Chrome";
import { content } from "./content";

// latin-ext şart: ğ, ş, ı, İ gibi Türkçe harfler bu alt kümede.
const display = Libre_Caslon_Text({
  variable: "--font-caslon",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});
const sans = Source_Sans_3({
  variable: "--font-source",
  subsets: ["latin", "latin-ext"],
});

export const layout = makeLayout({
  content,
  fontClass: `${display.variable} ${sans.variable}`,
  Header,
  Footer,
  description: (c) => c.hero.text,
  whatsappMessage: (c) => c.whatsappMessage,
});
