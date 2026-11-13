import { NextResponse } from "next/server";
import { Resend } from "resend";
import fs from "node:fs";
import path from "node:path";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, message: "Datos de formulario inválidos." },
        { status: 400 },
      );
    }

    const {
      name,
      company,
      email,
      phone,
      interest,
      people,
      message,
      _honey,
    } = body;

    // Filtro anti-spam Honeypot: si un bot llenó el campo oculto, simulamos éxito
    if (_honey) {
      return NextResponse.json({ success: true, message: "Mensaje procesado." });
    }

    // Validación básica de campos obligatorios
    if (!name || !email || !phone || !interest || !message) {
      return NextResponse.json(
        {
          success: false,
          message: "Por favor completa todos los campos requeridos.",
        },
        { status: 400 },
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          message:
            "El servicio de correo no está configurado (falta RESEND_API_KEY en .env.local).",
        },
        { status: 500 },
      );
    }

    const resend = new Resend(apiKey);
    const destination =
      process.env.CONTACT_DESTINATION_EMAIL || "contacto@procicats5.com.mx";
    const fromSender =
      process.env.RESEND_FROM || "PROCICATS5 <onboarding@resend.dev>";

    // Cargar logotipo oficial para adjuntarlo inline (cid:procica-logo)
    let logoAttachment:
      | {
          filename: string;
          content: Buffer;
          contentType: string;
          contentId: string;
        }
      | undefined;

    const logoPath = path.join(
      process.cwd(),
      "public",
      "images",
      "procicats5-email-logo.png",
    );

    if (fs.existsSync(logoPath)) {
      try {
        const logoBuffer = fs.readFileSync(logoPath);
        logoAttachment = {
          filename: "procica-logo.png",
          content: logoBuffer,
          contentType: "image/png",
          contentId: "procica-logo",
        };
      } catch (err) {
        console.warn("[Logo Read Warning]:", err);
      }
    }

    const htmlContent = `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Nueva Solicitud de Capacitación · PROCICATS5</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      background-color: #f1f5f9;
      margin: 0;
      padding: 24px;
      color: #0f172a;
    }
    .email-container {
      max-width: 600px;
      margin: 0 auto;
      background: #ffffff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 18px rgba(0, 0, 0, 0.06);
      border: 1px solid #e2e8f0;
    }
    .email-header {
      background: #ffffff;
      padding: 28px 32px 22px;
      text-align: center;
      border-top: 4px solid #ef4444;
      border-bottom: 1px solid #e2e8f0;
    }
    .email-logo {
      display: block;
      margin: 0 auto;
      width: 140px;
      max-width: 100%;
      height: auto;
      border: 0;
    }
    .email-body {
      padding: 32px;
    }
    h1 {
      font-size: 22px;
      color: #0f172a;
      margin: 0 0 12px;
      font-weight: 800;
    }
    .lead {
      font-size: 14px;
      color: #475569;
      margin: 0 0 24px;
      line-height: 1.6;
    }
    .info-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 24px;
      font-size: 14px;
    }
    .info-table th {
      width: 38%;
      color: #64748b;
      font-weight: 600;
      background: #f8fafc;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      padding: 12px 14px;
      text-align: left;
      border-bottom: 1px solid #f1f5f9;
    }
    .info-table td {
      color: #0f172a;
      font-weight: 600;
      padding: 12px 14px;
      text-align: left;
      border-bottom: 1px solid #f1f5f9;
    }
    .message-title {
      font-size: 13px;
      font-weight: 700;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin: 0 0 8px;
    }
    .message-box {
      background: #f8fafc;
      border-left: 3px solid #1d72fe;
      padding: 16px 18px;
      border-radius: 6px;
      font-size: 14px;
      color: #334155;
      line-height: 1.7;
      margin-bottom: 28px;
      white-space: pre-wrap;
    }
    .actions-box {
      text-align: center;
      padding: 16px 0;
    }
    .reply-btn {
      display: inline-block;
      background: #ef4444;
      color: #ffffff !important;
      text-decoration: none;
      padding: 12px 26px;
      border-radius: 6px;
      font-weight: 700;
      font-size: 14px;
    }
    .email-footer {
      background: #f8fafc;
      padding: 20px 32px;
      font-size: 12px;
      color: #94a3b8;
      border-top: 1px solid #e2e8f0;
      text-align: center;
      line-height: 1.6;
    }
  </style>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f1f5f9; margin: 0; padding: 24px; color: #0f172a;">
  <div class="email-container" style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 18px rgba(0, 0, 0, 0.06); border: 1px solid #e2e8f0;">
    <div class="email-header" style="background: #ffffff; padding: 28px 32px 22px; text-align: center; border-top: 4px solid #ef4444; border-bottom: 1px solid #e2e8f0;">
      <img
        class="email-logo"
        src="cid:procica-logo"
        alt="PROCICA TS5"
        width="140"
        style="display: block; margin: 0 auto; width: 140px; max-width: 100%; height: auto; border: 0;"
      />
    </div>

    <div class="email-body" style="padding: 32px;">
      <h1 style="font-size: 22px; color: #0f172a; margin: 0 0 12px; font-weight: 800;">Cotización de Capacitación</h1>
      <p class="lead" style="font-size: 14px; color: #475569; margin: 0 0 24px; line-height: 1.6;">
        Se ha recibido una nueva solicitud de información a través del formulario de contacto del sitio web.
      </p>

      <table class="info-table" style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
        <tbody>
          <tr>
            <th style="width: 38%; color: #64748b; font-weight: 600; background: #f8fafc; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; padding: 12px 14px; text-align: left; border-bottom: 1px solid #f1f5f9;">Solicitante</th>
            <td style="color: #0f172a; font-weight: 600; padding: 12px 14px; text-align: left; border-bottom: 1px solid #f1f5f9;">${escapeHtml(String(name))}</td>
          </tr>
          <tr>
            <th style="width: 38%; color: #64748b; font-weight: 600; background: #f8fafc; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; padding: 12px 14px; text-align: left; border-bottom: 1px solid #f1f5f9;">Empresa</th>
            <td style="color: #0f172a; font-weight: 600; padding: 12px 14px; text-align: left; border-bottom: 1px solid #f1f5f9;">${escapeHtml(String(company || "No especificada"))}</td>
          </tr>
          <tr>
            <th style="width: 38%; color: #64748b; font-weight: 600; background: #f8fafc; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; padding: 12px 14px; text-align: left; border-bottom: 1px solid #f1f5f9;">Correo</th>
            <td style="padding: 12px 14px; text-align: left; border-bottom: 1px solid #f1f5f9;"><a href="mailto:${escapeHtml(String(email))}" style="color:#1d72fe;text-decoration:none;font-weight:600;">${escapeHtml(String(email))}</a></td>
          </tr>
          <tr>
            <th style="width: 38%; color: #64748b; font-weight: 600; background: #f8fafc; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; padding: 12px 14px; text-align: left; border-bottom: 1px solid #f1f5f9;">Teléfono</th>
            <td style="padding: 12px 14px; text-align: left; border-bottom: 1px solid #f1f5f9;"><a href="tel:${escapeHtml(String(phone))}" style="color:#0f172a;text-decoration:none;font-weight:600;">${escapeHtml(String(phone))}</a></td>
          </tr>
          <tr>
            <th style="width: 38%; color: #64748b; font-weight: 600; background: #f8fafc; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; padding: 12px 14px; text-align: left; border-bottom: 1px solid #f1f5f9;">Tema de interés</th>
            <td style="color: #0f172a; font-weight: 600; padding: 12px 14px; text-align: left; border-bottom: 1px solid #f1f5f9;">${escapeHtml(String(interest))}</td>
          </tr>
          <tr>
            <th style="width: 38%; color: #64748b; font-weight: 600; background: #f8fafc; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; padding: 12px 14px; text-align: left; border-bottom: 1px solid #f1f5f9;">Participantes</th>
            <td style="color: #0f172a; font-weight: 600; padding: 12px 14px; text-align: left; border-bottom: 1px solid #f1f5f9;">${escapeHtml(String(people || "Por definir"))}</td>
          </tr>
        </tbody>
      </table>

      <div class="message-title" style="font-size: 13px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; margin: 0 0 8px;">Mensaje del cliente:</div>
      <div class="message-box" style="background: #f8fafc; border-left: 3px solid #1d72fe; padding: 16px 18px; border-radius: 6px; font-size: 14px; color: #334155; line-height: 1.7; margin-bottom: 28px; white-space: pre-wrap;">${escapeHtml(String(message))}</div>

      <div class="actions-box" style="text-align: center; padding: 16px 0;">
        <a class="reply-btn" href="mailto:${escapeHtml(String(email))}?subject=Respuesta%20a%20tu%20solicitud%20de%20capacitaci%C3%B3n%20%C2%B7%20PROCICATS5" style="display: inline-block; background: #ef4444; color: #ffffff !important; text-decoration: none; padding: 12px 26px; border-radius: 6px; font-weight: 700; font-size: 14px;">
          Responder a ${escapeHtml(String(name))}
        </a>
      </div>
    </div>

    <div class="email-footer" style="background: #f8fafc; padding: 20px 32px; font-size: 12px; color: #94a3b8; border-top: 1px solid #e2e8f0; text-align: center; line-height: 1.6;">
      Este correo fue generado automáticamente por el portal web de <strong>PROCICATS5</strong>.<br>
      Capacitación, Certificación y Seguridad Industrial con registro STPS.
    </div>
  </div>
</body>
</html>
    `.trim();

    const sendPayload: {
      from: string;
      to: string[];
      replyTo: string;
      subject: string;
      html: string;
      attachments?: {
        filename: string;
        content: Buffer;
        contentType: string;
        contentId: string;
      }[];
    } = {
      from: fromSender,
      to: [destination],
      replyTo: String(email),
      subject: `Nueva solicitud de capacitación: ${interest} · PROCICATS5`,
      html: htmlContent,
    };

    if (logoAttachment) {
      sendPayload.attachments = [logoAttachment];
    }

    const { error } = await resend.emails.send(sendPayload);

    if (error) {
      console.error("[Resend Error]:", error);
      return NextResponse.json(
        {
          success: false,
          message: error.message || "Error al enviar el correo con Resend.",
        },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Solicitud enviada con éxito.",
    });
  } catch (err) {
    console.error("[Contact API Error]:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Ocurrió un error inesperado al procesar la solicitud.",
      },
      { status: 500 },
    );
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
