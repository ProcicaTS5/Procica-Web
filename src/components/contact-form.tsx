"use client";

import { useState, type FormEvent } from "react";
import { Send, Mail, MessageCircle } from "lucide-react";
import { contact } from "@/lib/contact";

const interests = [
  "Capacitación para mi empresa",
  "Curso individual",
  "Paquetes",
  "Centro evaluador",
  "Escuela presencial",
  "Otro",
];

type Channel = "whatsapp" | "email";

export function ContactForm() {
  const [channel, setChannel] = useState<Channel>("whatsapp");
  const [sent, setSent] = useState(false);

  // El sitio es estático (sin servidor): el formulario arma el mensaje y lo abre
  // en WhatsApp o en el correo del usuario. Se puede conectar a un servicio de
  // envío (Formspree, Resend, etc.) cuando la empresa defina el contacto.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const lines = [
      `Nombre: ${get("name")}`,
      get("company") && `Empresa: ${get("company")}`,
      `Correo: ${get("email")}`,
      get("phone") && `Teléfono: ${get("phone")}`,
      `Interés: ${get("interest")}`,
      get("people") && `Participantes: ${get("people")}`,
      "",
      get("message"),
    ].filter(Boolean);
    const body = lines.join("\n");

    const url =
      channel === "whatsapp"
        ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(body)}`
        : `mailto:${contact.email}?subject=${encodeURIComponent(
            `Solicitud de información · ${get("interest")}`,
          )}&body=${encodeURIComponent(body)}`;

    window.open(url, "_blank", "noopener");
    setSent(true);
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>Nombre completo *</span>
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          <span>Empresa</span>
          <input name="company" autoComplete="organization" />
        </label>
        <label>
          <span>Correo electrónico *</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label>
          <span>Teléfono</span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label>
          <span>¿Qué te interesa? *</span>
          <select name="interest" required defaultValue="">
            <option value="" disabled>
              Selecciona una opción
            </option>
            {interests.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Número de participantes</span>
          <input name="people" type="number" min={1} />
        </label>
        <label className="form-full">
          <span>Mensaje *</span>
          <textarea name="message" rows={5} required placeholder="Cuéntanos qué necesita tu equipo..." />
        </label>
      </div>

      <div className="form-channel" role="radiogroup" aria-label="Enviar por">
        <span>Enviar por:</span>
        <button
          type="button"
          role="radio"
          aria-checked={channel === "whatsapp"}
          className={channel === "whatsapp" ? "filter active" : "filter"}
          onClick={() => setChannel("whatsapp")}
        >
          <MessageCircle size={14} /> WhatsApp
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={channel === "email"}
          className={channel === "email" ? "filter active" : "filter"}
          onClick={() => setChannel("email")}
        >
          <Mail size={14} /> Correo
        </button>
      </div>

      <button type="submit" className="button">
        Enviar solicitud <Send size={18} />
      </button>

      {sent && (
        <p className="form-success" role="status">
          Abrimos {channel === "whatsapp" ? "WhatsApp" : "tu correo"} con tu mensaje listo. Solo confirma el envío.
        </p>
      )}
    </form>
  );
}

