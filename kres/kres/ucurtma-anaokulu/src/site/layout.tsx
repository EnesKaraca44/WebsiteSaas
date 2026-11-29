import { Caveat_Brush, Fredoka, Nunito } from "next/font/google";
import { makeLayout } from "@/kit/layout";
import { Footer, Header } from "./Chrome";
import { content } from "./content";

// latin-ext şart: ğ, ş, ı, İ gibi Türkçe harfler bu alt kümede.
const display = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin", "latin-ext"],
});
const sans = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "latin-ext"],
});
// Pastel boya kalemi havasında el yazısı: yalnızca küçük notlar ve vurgular için.
const brush = Caveat_Brush({
  variable: "--font-brush",
  subsets: ["latin", "latin-ext"],
  weight: "400",
});

export const layout = makeLayout({
  content,
  fontClass: `${display.variable} ${sans.variable} ${brush.variable}`,
  Header,
  Footer,
  description: (c) => c.hero.text,
  whatsappMessage: (c) => c.whatsappMessage,
});
