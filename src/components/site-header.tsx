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
  { label: "Contacto", href: "/contacto" },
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
        <Link className="wordmark" href="/" aria-label="PROCICATS5, inicio">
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
          <span>
            PROCICA<span className="brand-red">TS5</span>
            <small>CAPACITACIÓN QUE TRANSFORMA</small>
          </span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenu(!menu)}
          aria-label={menu ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menu}
        >
          {menu ? <X size={24} /> : <Menu size={24} />}
        </button>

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
          <Link
            className="button button-small"
            href="/contacto"
            onClick={() => setMenu(false)}
          >
            Hablemos de tu capacitación <ArrowUpRight size={16} />
          </Link>
        </nav>
      </div>
    </header>
  );
}

