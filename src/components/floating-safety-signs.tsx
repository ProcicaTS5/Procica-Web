"use client";

export type SafetySign = {
  id: string;
  variant: "yellow" | "red" | "blue" | "green" | "orange";
  code: string;
  title: string;
  sub: string;
  className: string;
};

const SIGNS: SafetySign[] = [
  {
    id: "sign-voltage",
    variant: "yellow",
    code: "SEC-03 // 13.2 kV",
    title: "ALTO VOLTAJE",
    sub: "RIESGO ELÉCTRICO",
    className: "floating-sign--voltage",
  },
  {
    id: "sign-fire",
    variant: "red",
    code: "SEC-01 // CLASE ABC",
    title: "INFLAMABLE",
    sub: "COMBATE DE FUEGO",
    className: "floating-sign--fire",
  },
  {
    id: "sign-hardhat",
    variant: "blue",
    code: "SEC-04 // OBLIGATORIO",
    title: "USO DE CASCO",
    sub: "PROTECCIÓN CRANEAL",
    className: "floating-sign--hardhat",
  },
  {
    id: "sign-firstaid",
    variant: "green",
    code: "SEC-05 // AUXILIOS",
    title: "ZONA SEGURA",
    sub: "PRIMEROS AUXILIOS",
    className: "floating-sign--firstaid",
  },
  {
    id: "sign-heights",
    variant: "orange",
    code: "SEC-02 // +1.80 M",
    title: "TRABAJO EN ALTURAS",
    sub: "ARNÉS OBLIGATORIO",
    className: "floating-sign--heights",
  },
];

export function FloatingSafetySigns() {
  return (
    <aside
      className="school-safety-field"
      aria-label="Señalamientos industriales de seguridad física"
    >
      {SIGNS.map((sign) => (
        <div
          key={sign.id}
          className={`floating-safety-sign floating-safety-sign--${sign.variant} ${sign.className}`}
          role="status"
          aria-label={`${sign.title}: ${sign.sub}`}
          tabIndex={0}
        >
          {/* Placa Triangular Industrial de Alta Definición */}
          <div className="safety-sign-plate">
            {/* 1. ALTO VOLTAJE (AMARILLO INDUSTRIAL) */}
            {sign.variant === "yellow" && (
              <svg
                viewBox="0 0 120 106"
                className="safety-plate-svg"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="grad-yellow" x1="60" y1="7" x2="60" y2="104" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#ffe033" />
                    <stop offset="100%" stopColor="#f59e0b" />
                  </linearGradient>
                </defs>
                {/* Placa exterior con gradiente ámbar/amarillo */}
                <path
                  d="M 60 7 L 114 96 A 8 8 0 0 1 107 104 L 13 104 A 8 8 0 0 1 6 96 Z"
                  fill="url(#grad-yellow)"
                  stroke="#d97706"
                  strokeWidth="1.5"
                />
                {/* Borde triangular negro */}
                <path
                  d="M 60 18 L 105 92 A 4 4 0 0 1 101 97 L 19 97 A 4 4 0 0 1 15 92 Z"
                  fill="#0f172a"
                />
                {/* Campo interior amarillo */}
                <path
                  d="M 60 27 L 97 88 A 3 3 0 0 1 94 91 L 26 91 A 3 3 0 0 1 23 88 Z"
                  fill="url(#grad-yellow)"
                />
                {/* Remaches metálicos de fijación */}
                <circle cx="60" cy="11" r="2.4" fill="#334155" stroke="#94a3b8" strokeWidth="0.8" />
                <circle cx="14" cy="98" r="2.4" fill="#334155" stroke="#94a3b8" strokeWidth="0.8" />
                <circle cx="106" cy="98" r="2.4" fill="#334155" stroke="#94a3b8" strokeWidth="0.8" />
                {/* Rayo de alto voltaje con facetas de sombra y arcos de descarga */}
                <path d="M 63 38 L 47 62 L 58 62 L 54 83 L 74 57 L 62 57 Z" fill="#0f172a" />
                <path d="M 63 38 L 56 50 L 58 62 L 62 57 L 74 57 Z" fill="#1e293b" opacity="0.45" />
                <path
                  d="M 43 54 L 46 56 M 42 66 L 46 64 M 75 49 L 72 52 M 78 61 L 74 62"
                  stroke="#0f172a"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="54" cy="83" r="1.5" fill="#0f172a" />
              </svg>
            )}

            {/* 2. COMBATE DE INCENDIOS / INFLAMABLE (ROJO ALARMA) */}
            {sign.variant === "red" && (
              <svg
                viewBox="0 0 120 106"
                className="safety-plate-svg"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="grad-red" x1="60" y1="7" x2="60" y2="104" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="100%" stopColor="#b91c1c" />
                  </linearGradient>
                </defs>
                {/* Placa exterior roja */}
                <path
                  d="M 60 7 L 114 96 A 8 8 0 0 1 107 104 L 13 104 A 8 8 0 0 1 6 96 Z"
                  fill="url(#grad-red)"
                  stroke="#991b1b"
                  strokeWidth="1.5"
                />
                {/* Borde triangular blanco reflectante */}
                <path
                  d="M 60 18 L 105 92 A 4 4 0 0 1 101 97 L 19 97 A 4 4 0 0 1 15 92 Z"
                  fill="#ffffff"
                />
                {/* Campo interior rojo */}
                <path
                  d="M 60 25 L 98 89 A 3 3 0 0 1 95 92 L 25 92 A 3 3 0 0 1 22 89 Z"
                  fill="url(#grad-red)"
                />
                {/* Remaches de montaje */}
                <circle cx="60" cy="11" r="2.4" fill="#cbd5e1" stroke="#ffffff" strokeWidth="0.8" />
                <circle cx="14" cy="98" r="2.4" fill="#cbd5e1" stroke="#ffffff" strokeWidth="0.8" />
                <circle cx="106" cy="98" r="2.4" fill="#cbd5e1" stroke="#ffffff" strokeWidth="0.8" />
                {/* Extintor detallado con manómetro, palanca, boquilla y llamas */}
                <rect x="49" y="55" width="14" height="26" rx="4" fill="#ffffff" />
                <rect x="52" y="52" width="8" height="4" rx="1" fill="#ffffff" />
                <circle cx="47" cy="51" r="2.8" fill="#ffffff" stroke="#991b1b" strokeWidth="0.8" />
                <path d="M 52 50 L 48 50 M 56 46 L 56 52" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                <path d="M 56 46 L 63 45 M 56 48 L 64 50" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                <circle cx="53" cy="46" r="1.8" stroke="#ffffff" strokeWidth="1.2" fill="none" />
                <path d="M 59 52 C 67 52 68 62 67 72 L 67 76" stroke="#ffffff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <rect x="65" y="75" width="4" height="6" rx="1" fill="#ffffff" />
                {/* Llamas de fuego a la derecha */}
                <path
                  d="M 72 65 C 71 58 75 54 77 49 C 78 53 80 55 82 56 C 84 52 83 47 80 43 C 86 46 90 53 89 60 C 89 68 83 74 76 74 C 71 74 68 70 69 66 C 70 68 72 69 74 68 Z"
                  fill="#ffd000"
                />
                <path d="M 76 68 C 75 64 77 62 79 59 C 80 62 82 63 83 63 C 83 66 80 69 77 69 Z" fill="#ffffff" />
              </svg>
            )}

            {/* 3. CASCO OBLIGATORIO / EPP (AZUL INDUSTRIAL) */}
            {sign.variant === "blue" && (
              <svg
                viewBox="0 0 120 106"
                className="safety-plate-svg"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="grad-blue" x1="60" y1="7" x2="60" y2="104" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#1d4ed8" />
                  </linearGradient>
                </defs>
                {/* Placa azul */}
                <path
                  d="M 60 7 L 114 96 A 8 8 0 0 1 107 104 L 13 104 A 8 8 0 0 1 6 96 Z"
                  fill="url(#grad-blue)"
                  stroke="#1e40af"
                  strokeWidth="1.5"
                />
                {/* Borde blanco */}
                <path
                  d="M 60 18 L 105 92 A 4 4 0 0 1 101 97 L 19 97 A 4 4 0 0 1 15 92 Z"
                  fill="#ffffff"
                />
                {/* Campo interior azul */}
                <path
                  d="M 60 25 L 98 89 A 3 3 0 0 1 95 92 L 25 92 A 3 3 0 0 1 22 89 Z"
                  fill="url(#grad-blue)"
                />
                {/* Remaches */}
                <circle cx="60" cy="11" r="2.4" fill="#cbd5e1" stroke="#ffffff" strokeWidth="0.8" />
                <circle cx="14" cy="98" r="2.4" fill="#cbd5e1" stroke="#ffffff" strokeWidth="0.8" />
                <circle cx="106" cy="98" r="2.4" fill="#cbd5e1" stroke="#ffffff" strokeWidth="0.8" />
                {/* Casco industrial completo con cresta de refuerzo, visera y barboquejo */}
                <path d="M 40 68 C 40 50 49 43 60 43 C 71 43 80 50 80 68 Z" fill="#ffffff" />
                <path d="M 57 43 C 57 41 63 41 63 43 L 64 64 L 56 64 Z" fill="#dbeafe" />
                <path d="M 35 68 C 35 65 85 65 85 68 L 87 72 C 87 73 33 73 33 72 Z" fill="#ffffff" />
                <rect x="42" y="62" width="4" height="5" rx="1" fill="#1d4ed8" />
                <rect x="74" y="62" width="4" height="5" rx="1" fill="#1d4ed8" />
                <path d="M 44 71 C 46 80 56 84 60 84 C 64 84 74 80 76 71" stroke="#ffffff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                <circle cx="60" cy="83" r="1.8" fill="#3b82f6" stroke="#ffffff" strokeWidth="1" />
              </svg>
            )}

            {/* 4. PRIMEROS AUXILIOS / ZONA SEGURA (VERDE SEGURIDAD) */}
            {sign.variant === "green" && (
              <svg
                viewBox="0 0 120 106"
                className="safety-plate-svg"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="grad-green" x1="60" y1="7" x2="60" y2="104" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#22c55e" />
                    <stop offset="100%" stopColor="#15803d" />
                  </linearGradient>
                </defs>
                {/* Placa verde */}
                <path
                  d="M 60 7 L 114 96 A 8 8 0 0 1 107 104 L 13 104 A 8 8 0 0 1 6 96 Z"
                  fill="url(#grad-green)"
                  stroke="#166534"
                  strokeWidth="1.5"
                />
                {/* Borde blanco */}
                <path
                  d="M 60 18 L 105 92 A 4 4 0 0 1 101 97 L 19 97 A 4 4 0 0 1 15 92 Z"
                  fill="#ffffff"
                />
                {/* Campo interior verde */}
                <path
                  d="M 60 25 L 98 89 A 3 3 0 0 1 95 92 L 25 92 A 3 3 0 0 1 22 89 Z"
                  fill="url(#grad-green)"
                />
                {/* Remaches */}
                <circle cx="60" cy="11" r="2.4" fill="#cbd5e1" stroke="#ffffff" strokeWidth="0.8" />
                <circle cx="14" cy="98" r="2.4" fill="#cbd5e1" stroke="#ffffff" strokeWidth="0.8" />
                <circle cx="106" cy="98" r="2.4" fill="#cbd5e1" stroke="#ffffff" strokeWidth="0.8" />
                {/* Cruz médica de rescate con relieve y pulso vital ECG */}
                <path d="M 54 44 L 66 44 L 66 54 L 76 54 L 76 66 L 66 66 L 66 76 L 54 76 L 54 66 L 44 66 L 44 54 L 54 54 Z" fill="#ffffff" />
                <path d="M 66 44 L 66 54 L 76 54 L 76 66 L 66 66 L 66 76 L 60 76 L 60 44 Z" fill="#dcfce7" opacity="0.65" />
                <path d="M 40 60 L 51 60 L 55 52 L 60 70 L 65 56 L 69 60 L 80 60" stroke="#15803d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}

            {/* 5. TRABAJO EN ALTURAS / CAÍDA (NARANJA RESCATE) */}
            {sign.variant === "orange" && (
              <svg
                viewBox="0 0 120 106"
                className="safety-plate-svg"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="grad-orange" x1="60" y1="7" x2="60" y2="104" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#fb923c" />
                    <stop offset="100%" stopColor="#ea580c" />
                  </linearGradient>
                </defs>
                {/* Placa naranja */}
                <path
                  d="M 60 7 L 114 96 A 8 8 0 0 1 107 104 L 13 104 A 8 8 0 0 1 6 96 Z"
                  fill="url(#grad-orange)"
                  stroke="#c2410c"
                  strokeWidth="1.5"
                />
                {/* Borde negro */}
                <path
                  d="M 60 18 L 105 92 A 4 4 0 0 1 101 97 L 19 97 A 4 4 0 0 1 15 92 Z"
                  fill="#0f172a"
                />
                {/* Campo interior naranja */}
                <path
                  d="M 60 27 L 97 88 A 3 3 0 0 1 94 91 L 26 91 A 3 3 0 0 1 23 88 Z"
                  fill="url(#grad-orange)"
                />
                {/* Remaches */}
                <circle cx="60" cy="11" r="2.4" fill="#334155" stroke="#94a3b8" strokeWidth="0.8" />
                <circle cx="14" cy="98" r="2.4" fill="#334155" stroke="#94a3b8" strokeWidth="0.8" />
                <circle cx="106" cy="98" r="2.4" fill="#334155" stroke="#94a3b8" strokeWidth="0.8" />
                {/* Plataforma con pernos, operario con casco y arnés, y vector de caída */}
                <path d="M 38 72 L 56 72 L 56 84 L 82 84" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="38" y1="77" x2="56" y2="77" stroke="#0f172a" strokeWidth="1.8" />
                <line x1="44" y1="72" x2="44" y2="77" stroke="#0f172a" strokeWidth="1.5" />
                <line x1="50" y1="72" x2="50" y2="77" stroke="#0f172a" strokeWidth="1.5" />
                <circle cx="68" cy="46" r="3.4" fill="#0f172a" />
                <path d="M 65 44 C 65 42 71 42 71 44 L 72 46 L 64 46 Z" fill="#ffd000" />
                <path d="M 66 50 L 59 61 L 52 62" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
                <path d="M 62 55 L 70 59 L 76 56" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
                <path d="M 59 61 L 55 69 L 50 69" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
                <path d="M 58 64 L 64 70 L 69 68" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
                <path d="M 60 74 L 60 79 M 66 74 L 66 80" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
                <path d="M 74 65 L 77 72 L 81 67" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 2.5" />
              </svg>
            )}
          </div>

          {/* Placa / Etiqueta informativa inferior */}
          <div className="safety-sign-tag">
            <span className="safety-tag-code">{sign.code}</span>
            <strong className="safety-tag-title">{sign.title}</strong>
            <span className="safety-tag-sub">{sign.sub}</span>
          </div>
        </div>
      ))}
    </aside>
  );
}
