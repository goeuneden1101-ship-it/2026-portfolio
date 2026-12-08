import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "../tokens.css";
import "../globals.css";
import { dmSans, instrumentSerif, sourGummy } from "../fonts";
import { Header } from "@/components/Header";
import { dictionaries } from "@/content";
import { isLang, languages } from "@/content/types";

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
    <html lang={lang} className={`${dmSans.variable} ${instrumentSerif.variable} ${sourGummy.variable}`}>
      <body>
        <Header lang={lang} nav={dictionaries[lang].nav} />
        {children}
      </body>
    </html>
  );
}
