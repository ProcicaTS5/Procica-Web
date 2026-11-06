import type { Metadata } from "next";
import "./globals.css";
import { canIndexSite, getSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  robots: { index: canIndexSite(), follow: canIndexSite() },
  title: {
    default: "PROCICATS5 | Capacitación industrial",
    template: "%s | PROCICATS5",
  },
  description:
    "Capacitación industrial, seguridad y formación técnica para empresas y profesionales.",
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
