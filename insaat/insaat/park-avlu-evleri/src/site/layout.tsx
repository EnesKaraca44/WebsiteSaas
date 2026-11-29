import { Figtree, Newsreader } from "next/font/google";
import { makeLayout } from "@/kit/layout";
import { Footer, Header } from "./Chrome";
import { content } from "./content";

// latin-ext şart: ğ, ş, ı, İ gibi Türkçe harfler bu alt kümede.
const display = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin", "latin-ext"],
});
const sans = Figtree({
  variable: "--font-figtree",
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
