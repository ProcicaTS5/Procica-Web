// Datos de contacto y ubicación centralizados de PROCICATS5.

export const contact = {
  email: "contacto@procicats5.com.mx",
  facebook: "https://www.facebook.com/people/Procica-TS5/61597050506553/",
  whatsapp: "522227091535", // formato internacional sin "+"
  whatsappLabel: "222 709 1535",
  formSubmitTarget:
    process.env.NEXT_PUBLIC_FORMSUBMIT_ID || "contacto@procicats5.com.mx",
};

export const school = {
  name: "Escuela Técnica PROCICATS5",
  address: "Revolución 33, Nueva San Salvador",
  city: "72017 Heroica Puebla de Zaragoza, Pue.",
  fullAddress: "Revolución 33, Nueva San Salvador, 72017 Heroica Puebla de Zaragoza, Pue.",
  schedule: "Lunes a viernes · 8:00 a 18:00 h",
  // Consulta usada para el mapa embebido de Google Maps y enlace directo.
  mapQuery: "Revolución 33, Nueva San Salvador, 72017 Heroica Puebla de Zaragoza, Pue.",
};

export const mapEmbedUrl = (query: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;

export const mapLinkUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
