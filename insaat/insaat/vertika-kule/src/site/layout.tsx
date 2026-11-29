import { Belleza, Manrope } from "next/font/google";
import { makeLayout } from "@/kit/layout";
import { Footer, Header } from "./Chrome";
import { content } from "./content";

// latin-ext şart: ğ, ş, ı, İ gibi Türkçe harfler bu alt kümede.
const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"],
});
// Başlık fontu: Optima benzeri Belleza. Önceki Tenor Sans latin-ext ile yüklense de
// fontun kendisi "ı" harfini noktalı "i", "Ş" harfini virgüllü (Romence Ș) çiziyordu.
const display = Belleza({
  variable: "--font-belleza",
  weight: "400",
  subsets: ["latin", "latin-ext"],
});

export const layout = makeLayout({
  content,
  fontClass: `${sans.variable} ${display.variable}`,
  Header,
  Footer,
  description: (c) => c.hero.text,
  whatsappMessage: (c) => c.whatsappMessage,
});
