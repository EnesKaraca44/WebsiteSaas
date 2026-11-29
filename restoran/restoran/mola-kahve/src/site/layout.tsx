import { Caveat, DM_Serif_Display, Karla } from "next/font/google";
import { makeLayout } from "@/kit/layout";
import { Footer, Header } from "./Chrome";
import { content } from "./content";

// latin-ext şart: ğ, ş, ı, İ gibi Türkçe harfler bu alt kümede.
const display = DM_Serif_Display({
  variable: "--font-dmserif",
  subsets: ["latin", "latin-ext"],
  weight: "400",
});
// El yazısı yalnızca küçük vurgular için (tebeşir tahtası başlıkları, notlar).
const hand = Caveat({
  variable: "--font-caveat",
  subsets: ["latin", "latin-ext"],
  weight: ["600"],
});
const sans = Karla({
  variable: "--font-karla",
  subsets: ["latin", "latin-ext"],
});

export const layout = makeLayout({
  content,
  fontClass: `${display.variable} ${hand.variable} ${sans.variable}`,
  Header,
  Footer,
  description: (c) => c.hero.text,
  whatsappMessage: (c) => c.whatsappMessage,
});
