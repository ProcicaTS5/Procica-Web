import type { Metadata } from "next";
import "./globals.css";
import { getSiteUrl } from "@/lib/site";
import { contact, school } from "@/lib/contact";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  robots: { index: true, follow: true },
  verification: {
    google: "vPjxt06XlmunG1G6aRTysRHhxHKGb51dzhVMb2kwfDQ",
  },
  title: {
    default: "PROCICA TS5",
    template: "%s | PROCICA TS5",
  },
  description:
    "PROCICA TS5, también conocida como PROCICATS5: capacitación en seguridad industrial en Puebla. Cursos normativos STPS con DC-3, brigadas y formación técnica.",
  applicationName: "PROCICA TS5",
  category: "education",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: "PROCICA TS5",
    title: "PROCICA TS5 | Capacitación Industrial y Escuela Técnica en Puebla",
    description:
      "Cursos normativos STPS con DC-3, brigadas de emergencia y formación técnica en Puebla.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PROCICA TS5 | Capacitación Industrial y Escuela Técnica en Puebla",
    description:
      "Cursos normativos STPS con DC-3, brigadas de emergencia y formación técnica en Puebla.",
  },
};

const SITE_ORIGIN = (getSiteUrl()?.origin ?? "https://www.procicats5.com").replace(/\/$/, "");

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/`,
      name: "PROCICA TS5",
      alternateName: ["PROCICATS5", "Procica TS5", "Procica"],
      inLanguage: "es-MX",
      publisher: { "@id": `${SITE_ORIGIN}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_ORIGIN}/#organization`,
      name: "PROCICA TS5",
      alternateName: "PROCICATS5",
      url: `${SITE_ORIGIN}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_ORIGIN}/favicon-192x192.png`,
        width: 192,
        height: 192,
      },
      email: contact.email,
      sameAs: [contact.facebook],
      address: {
        "@type": "PostalAddress",
        streetAddress: school.address,
        addressLocality: "Heroica Puebla de Zaragoza",
        addressRegion: "Puebla",
        postalCode: "72017",
        addressCountry: "MX",
      },
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_ORIGIN}/#navigation`,
      name: "Navegación principal de PROCICA TS5",
      itemListElement: [
        { "@type": "SiteNavigationElement", position: 1, name: "Capacitaciones", url: `${SITE_ORIGIN}/capacitaciones/` },
        { "@type": "SiteNavigationElement", position: 2, name: "Centro Evaluador", url: `${SITE_ORIGIN}/centro-evaluador/` },
        { "@type": "SiteNavigationElement", position: 3, name: "Nuestra Escuela", url: `${SITE_ORIGIN}/escuela/` },
        { "@type": "SiteNavigationElement", position: 4, name: "Cotizar Capacitación", url: `${SITE_ORIGIN}/contacto/` },
        { "@type": "SiteNavigationElement", position: 5, name: "Nosotros", url: `${SITE_ORIGIN}/nosotros/` },
        { "@type": "SiteNavigationElement", position: 6, name: "Experiencia", url: `${SITE_ORIGIN}/experiencia/` },
      ],
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" data-scroll-behavior="smooth">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <div className="site-content-wrapper">{children}</div>
      </body>
    </html>
  );
}
