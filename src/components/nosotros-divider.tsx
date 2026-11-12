"use client";

export function NosotrosDivider() {
  return (
    <div
      className="nosotros-industrial-divider-wrap"
      id="nosotros-divider"
      aria-hidden="true"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 52"
        width="100%"
        height="52"
        preserveAspectRatio="none"
        className="nosotros-industrial-divider"
      >
        <defs>
          <linearGradient id="procicaRedBeam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ca1d35" />
            <stop offset="60%" stopColor="#ce2238" />
            <stop offset="100%" stopColor="#ef233c" />
          </linearGradient>
          <linearGradient id="procicaBlueRail" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="40%" stopColor="#a4beeb" />
            <stop offset="100%" stopColor="#8faee4" />
          </linearGradient>
          <filter id="dividerGleam" x="-2%" y="-10%" width="104%" height="130%">
            <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.4" />
          </filter>
        </defs>

        {/* Fondo superior blanco (conecta fluidamente con sección Quiénes Somos) */}
        <rect x="0" y="0" width="1440" height="24" fill="#ffffff" />

        {/* Fondo inferior azul marino profundo (conecta directamente con sección Escudo #080e1b) */}
        <path
          d="M 0,24 L 681,24 L 700,36 L 774,36 L 774,33 L 1440,33 L 1440,52 L 0,52 Z"
          fill="#080e1b"
        />

        {/* Gap diagonal blanco (desciende hacia la zona oscura creando el corte chevron) */}
        <polygon points="681,24 760,24 774,36 700,36" fill="#ffffff" />

        {/* Franja estructural PROCICATS5 alargada hasta la mitad exacta (50%) con chamfer a 45° */}
        <polygon
          points="0,14 700,14 735,36 700,36 681,24 0,24"
          fill="url(#procicaRedBeam)"
          filter="url(#dividerGleam)"
        />

        {/* Franja azul celeste / acero industrial con corte diagonal paralelo (ocupa el 50% derecho) */}
        <polygon
          points="760,24 1440,24 1440,33 774,33"
          fill="url(#procicaBlueRail)"
          filter="url(#dividerGleam)"
        />

        {/* Acentos de telemetría digital en el extremo derecho superior */}
        <g fill="#93c5fd" opacity="0.32">
          <rect x="1310" y="9" width="13" height="15" rx="1" />
          <rect x="1330" y="12" width="9" height="12" rx="1" />
          <rect x="1345" y="8" width="12" height="16" rx="1" />
          <rect x="1364" y="5" width="16" height="19" rx="1" />
          <rect x="1388" y="11" width="9" height="13" rx="1" />
          <rect x="1404" y="7" width="14" height="17" rx="1" />
          <rect x="1424" y="10" width="8" height="14" rx="1" />
        </g>
      </svg>
    </div>
  );
}
