"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Nosotros", href: "/nosotros" },
  { label: "Experiencia", href: "/experiencia" },
  { label: "Capacitaciones", href: "/cursos" },
  { label: "Centro Evaluador", href: "/centro-evaluador" },
  { label: "Nuestra Escuela", href: "/escuela" },
];

export function SiteHeader() {
  const [menu, setMenu] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/cursos") {
      return pathname.startsWith("/cursos");
    }
    return pathname === href;
  };

  return (
    <header className="header">
      <div className="container nav">
        <Link className="wordmark" href="/" aria-label="PROCICA TS5, volver al inicio">
          <svg className="brand-symbol" viewBox="0 0 504 538" aria-hidden="true">
            <image
              href="/images/procicats5-ring-blue.png"
              x="0"
              y="0"
              width="504"
              height="538"
            />
            <image
              href="/images/procicats5-ring-orange.png"
              x="0"
              y="0"
              width="504"
              height="538"
            />
            <image
              href="/images/procicats5-ring-red.png"
              x="0"
              y="0"
              width="504"
              height="538"
            />
            <image
              href="/images/procicats5-core.png"
              x="0"
              y="0"
              width="504"
              height="538"
            />
          </svg>
          <div className="wordmark-text">
            <span className="wordmark-brand">PROCICA</span>
            <span className="wordmark-sub">
              <span className="wordmark-line" />
              <span className="wordmark-ts5">TS5</span>
              <span className="wordmark-line" />
            </span>
          </div>
        </Link>

        <nav
          className={menu ? "nav-links open" : "nav-links"}
          aria-label="Navegación principal"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? "is-active" : undefined}
                onClick={() => setMenu(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="mobile-cta-wrapper">
            <Link
              className="header-cta"
              href="/contacto"
              onClick={() => setMenu(false)}
            >
              <span>Cotizar Capacitación</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </nav>

        <div className="header-actions">
          <Link
            className="header-cta desktop-only"
            href="/contacto"
          >
            <span>Cotizar Capacitación</span>
            <ArrowUpRight size={16} />
          </Link>

          <button
            className="menu-toggle"
            onClick={() => setMenu(!menu)}
            aria-label={menu ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menu}
          >
            {menu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
