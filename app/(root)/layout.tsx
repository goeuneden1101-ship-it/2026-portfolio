import type { ReactNode } from "react";

/** Root layout for the language-picking page at "/" only; the site itself lives under /[lang] */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
