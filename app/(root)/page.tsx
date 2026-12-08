import type { Metadata } from "next";

export const metadata: Metadata = { title: "Goeun — Product Designer" };

// Static hosting has no server redirects: send visitors to their language in the browser,
// with English as the fallback when scripts are off
const pickLanguage = `location.replace(navigator.language.toLowerCase().startsWith("ko") ? "/ko/" : "/en/")`;

export default function LanguagePicker() {
  return (
    <>
      <meta httpEquiv="refresh" content="1; url=/en/" />
      <script dangerouslySetInnerHTML={{ __html: pickLanguage }} />
      <p><a href="/en/">English</a> · <a href="/ko/">한국어</a></p>
    </>
  );
}
