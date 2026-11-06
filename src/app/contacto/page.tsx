import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContactForm } from "@/components/contact-form";
import { contact, school } from "@/lib/contact";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto | PROCICATS5",
  description: "Solicita información sobre capacitaciones, paquetes, centro evaluador o la escuela PROCICATS5.",
  alternates: { canonical: canonical("/contacto") },
};

export default function ContactoPage() {
  return (
    <>
      <SiteHeader />
      <main className="container section">
        <div className="breadcrumbs">
          <Link href="/">Inicio</Link>
          <span>/</span>
          <span>Contacto</span>
        </div>

        <div className="contact-page">
          <div>
            <p className="eyebrow">EL PRIMER PASO ES CONVERSAR</p>
            <h1 className="catalog-title">
              Hablemos de
              <br />
              <span>tu capacitación.</span>
            </h1>
            <p className="contact-page-lead">
              Llena el formulario y te responderemos a la brevedad con una propuesta para tu equipo.
            </p>

            <div className="contact-card">
              <a className="contact-row" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
                <Phone />
                <span>
                  <small>WHATSAPP</small>
                  {contact.whatsappLabel}
                </span>
                <ArrowUpRight />
              </a>
              <a className="contact-row" href={`mailto:${contact.email}`}>
                <Mail />
                <span>
                  <small>CORREO</small>
                  {contact.email}
                </span>
                <ArrowUpRight />
              </a>
              <Link className="contact-row" href="/escuela#ubicacion">
                <MapPin />
                <span>
                  <small>ESCUELA</small>
                  {school.city}
                </span>
                <ArrowUpRight />
              </Link>
            </div>
          </div>

          <ContactForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

