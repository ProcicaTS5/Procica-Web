import type { Metadata } from "next";
import "./globals.css";
import { getSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  robots: { index: true, follow: true },
  title: {
    default: "PROCICA TS5 (PROCICATS5) | Capacitación en Puebla",
    template: "%s | PROCICATS5",
  },
  description:
    "PROCICA TS5, también conocida como PROCICATS5: capacitación en seguridad industrial en Puebla. Cursos normativos STPS con DC-3, brigadas y formación técnica.",
  applicationName: "PROCICATS5",
  category: "education",
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: "PROCICATS5",
    title: "PROCICA TS5 (PROCICATS5) | Capacitación en Puebla",
    description:
      "Cursos normativos STPS con DC-3, brigadas de emergencia y formación técnica en Puebla.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PROCICA TS5 (PROCICATS5) | Capacitación en Puebla",
    description:
      "Cursos normativos STPS con DC-3, brigadas de emergencia y formación técnica en Puebla.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" data-scroll-behavior="smooth">
      <body>
        <div className="site-content-wrapper">{children}</div>
      </body>
    </html>
  );
}
