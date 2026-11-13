// Datos de contacto y ubicación centralizados.
// TODO: confirmar con la empresa el correo, WhatsApp y dirección definitivos.

export const contact = {
  email: "julio.tapia@procicats5.com.mx",
  whatsapp: "522227091535", // formato internacional sin "+"
  whatsappLabel: "222 709 1535",
  // Destinatario del formulario de contacto:
  // Puede ser una dirección de correo (ej. "luisbeto1204@gmail.com") o un Token anónimo
  // de FormSubmit (ej. "f8a9b2c3d4...") para mayor privacidad y evitar spam.
  formSubmitTarget:
    process.env.NEXT_PUBLIC_FORMSUBMIT_ID || "luisbeto1204@gmail.com",
};

export const school = {
  name: "Escuela Técnica PROCICATS5",
  address: "Dirección por confirmar",
  city: "Puebla, Pue., México",
  schedule: "Lunes a viernes · 8:00 a 18:00 h (por confirmar)",
  // Consulta usada para el mapa embebido de Google Maps.
  mapQuery: "Puebla, Puebla, México",
};

export const mapEmbedUrl = (query: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;

export const mapLinkUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

