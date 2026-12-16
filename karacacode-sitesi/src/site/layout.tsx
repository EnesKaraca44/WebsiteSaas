import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { makeLayout } from "@/kit/layout";
import { Footer, Header } from "./Chrome";
import { content } from "./content";
import { themeScript } from "./theme";

// latin-ext şart: ğ, ş, ı, İ gibi Türkçe harfler bu alt kümede.
const display = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
});
const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});
const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
});

export const layout = makeLayout({
  content,
  fontClass: `${display.variable} ${sans.variable} ${mono.variable}`,
  Header,
  Footer,
  title: (c) => c.seo.home.title,
  description: (c) => c.seo.home.description,
  whatsappMessage: (c) => c.whatsappMessage,
  headScript: themeScript,
});
