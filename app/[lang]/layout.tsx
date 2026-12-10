import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "../tokens.css";
import "../globals.css";
import { fontVariables } from "../fonts";
import { Cursor } from "@/components/Cursor";
import { Header } from "@/components/Header";
import { ThemeKeeper } from "@/components/ThemeKeeper";
import { dictionaries } from "@/content";
import { isLang, languages } from "@/content/types";

/**
 * Light by default. A theme picked with the time switch lasts for the visit (this tab),
 * so it carries over to the project pages without a flash of the light theme.
 */
const themeScript = `try{if(sessionStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

type Props = { children: ReactNode; params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => languages.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const { siteTitle, siteDescription } = dictionaries[lang];
  return { title: siteTitle, description: siteDescription };
}

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    // The theme script sets data-theme before React hydrates
    <html lang={lang} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Header lang={lang} nav={dictionaries[lang].nav} />
        {children}
        <Cursor />
        <ThemeKeeper />
      </body>
    </html>
  );
}
