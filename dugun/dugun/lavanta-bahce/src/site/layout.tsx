import { Dancing_Script, Lato, Playfair_Display } from "next/font/google";
import { makeLayout } from "@/kit/layout";
import { Footer, Header } from "./Chrome";
import { content } from "./content";

// latin-ext şart: ğ, ş, ı, İ gibi Türkçe harfler bu alt kümede.
const display = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext"],
});
const script = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin", "latin-ext"],
});
const sans = Lato({
  variable: "--font-lato",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "700"],
});

export const layout = makeLayout({
  content,
  fontClass: `${display.variable} ${script.variable} ${sans.variable}`,
  Header,
  Footer,
  description: (c) => c.hero.text,
  whatsappMessage: (c) => c.whatsappMessage,
});
