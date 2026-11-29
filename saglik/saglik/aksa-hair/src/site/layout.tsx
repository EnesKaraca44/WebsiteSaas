import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import { makeLayout } from "@/kit/layout";
import { Footer, Header } from "./Chrome";
import { content } from "./content";

// latin-ext şart: ğ, ş, ı, İ gibi Türkçe harfler bu alt kümede.
const display = Red_Hat_Display({
  variable: "--font-redhat-display",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "700", "900"],
});
const sans = Red_Hat_Text({
  variable: "--font-redhat-text",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "700"],
});

export const layout = makeLayout({
  content,
  fontClass: `${display.variable} ${sans.variable}`,
  Header,
  Footer,
  description: (c) => c.hero.text,
  whatsappMessage: (c) => c.whatsappMessage,
});
