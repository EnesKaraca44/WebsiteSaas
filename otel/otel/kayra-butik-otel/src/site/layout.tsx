import { Lora, Outfit } from "next/font/google";
import { makeLayout } from "@/kit/layout";
import { Footer, Header } from "./Chrome";
import { content } from "./content";

// latin-ext şart: ğ, ş, ı, İ gibi Türkçe harfler bu alt kümede.
const display = Lora({
  variable: "--font-lora",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
});
const sans = Outfit({
  variable: "--font-outfit",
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
