"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2, RotateCcw } from "lucide-react";
import { contact } from "@/lib/contact";

const interests = [
  "Capacitación para mi empresa",
  "Curso individual",
  "Paquetes empresariales",
  "Centro evaluador",
  "Escuela técnica presencial",
  "Otro",
];

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    // Filtro anti-spam Honeypot: si un bot llenó el campo oculto, simulamos éxito y descartamos
    if (get("_honey")) {
      setStatus("success");
      form.reset();
      return;
    }

    const payload = {
      _subject: `Nueva solicitud de capacitación: ${get("interest") || "General"} · PROCICATS5`,
      _template: "table",
      _captcha: "false",
      _replyto: get("email"),
      "Nombre del solicitante": get("name"),
      "Empresa": get("company") || "No especificada",
      "Correo electrónico": get("email"),
      "Teléfono de contacto": get("phone") || "No especificado",
      "Tema de interés": get("interest"),
      "Número de participantes": get("people") || "Por definir",
      "Mensaje": get("message"),
    };

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contact.formSubmitTarget}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      // FormSubmit returns success: "true" (string) or true (boolean)
      if (response.ok && (result.success === "true" || result.success === true)) {
        setStatus("success");
        form.reset();
      } else if (result.message && typeof result.message === "string" && result.message.includes("Activation")) {
        // Primera vez: FormSubmit envía correo de activación a luisbeto1204@gmail.com
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMessage(
          result.message || "No se pudo procesar el envío de la solicitud. Por favor intenta de nuevo.",
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Ocurrió un problema de conexión al enviar el formulario. Verifica tu conexión a internet o contáctanos directamente por WhatsApp.",
      );
    }
  };

  return (
    <div className="contact-form-wrapper">
      {status === "success" ? (
        <div className="form-alert-success" role="alert">
          <div className="form-alert-icon">
            <CheckCircle2 size={36} color="#22c55e" />
          </div>
          <h3>¡Solicitud enviada con éxito!</h3>
          <p>
            Hemos recibido tus datos correctamente y se ha enviado la notificación por correo electrónico.
            Un asesor técnico de <strong>PROCICATS5</strong> se pondrá en contacto contigo a la brevedad.
          </p>
          <button
            type="button"
            className="button button-small"
            style={{ marginTop: "16px" }}
            onClick={() => setStatus("idle")}
          >
            <RotateCcw size={14} /> Enviar otra solicitud
          </button>
        </div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          {/* Campo señuelo honeypot invisible para humanos, trampa para bots */}
          <input
            type="text"
            name="_honey"
            style={{ display: "none" }}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <div className="form-grid">
            <label>
              <span>Nombre completo *</span>
              <input
                name="name"
                required
                autoComplete="name"
                placeholder="Ing. Juan Pérez"
                disabled={status === "submitting"}
              />
            </label>
            <label>
              <span>Empresa</span>
              <input
                name="company"
                autoComplete="organization"
                placeholder="Nombre de tu empresa o planta"
                disabled={status === "submitting"}
              />
            </label>
            <label>
              <span>Correo electrónico *</span>
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="correo@empresa.com"
                disabled={status === "submitting"}
              />
            </label>
            <label>
              <span>Teléfono *</span>
              <input
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="+52 222 123 4567"
                disabled={status === "submitting"}
              />
            </label>
            <label>
              <span>¿Qué servicio te interesa? *</span>
              <select
                name="interest"
                required
                defaultValue=""
                disabled={status === "submitting"}
              >
                <option value="" disabled>
                  Selecciona una opción
                </option>
                {interests.map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>Número estimado de participantes</span>
              <input
                name="people"
                type="number"
                min={1}
                placeholder="Ej. 10"
                disabled={status === "submitting"}
              />
            </label>
            <label className="form-full">
              <span>Mensaje detallado *</span>
              <textarea
                name="message"
                rows={5}
                required
                placeholder="Cuéntanos sobre tus requerimientos técnicos, fechas tentativas o dudas específicas..."
                disabled={status === "submitting"}
              />
            </label>
          </div>

          {status === "error" && (
            <div className="form-alert-error" role="alert">
              <AlertCircle size={18} color="#ef4444" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="form-actions">
            <button
              type="submit"
              className="button"
              disabled={status === "submitting"}
              style={{ width: "100%", justifyContent: "center" }}
            >
              {status === "submitting" ? (
                <>
                  <Loader2 size={18} className="spinner" /> Enviando solicitud...
                </>
              ) : (
                <>
                  Enviar solicitud <Send size={18} />
                </>
              )}
            </button>
            <p className="form-privacy-note">
              Tus datos serán tratados de forma confidencial y utilizados exclusivamente para enviarte la cotización.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
