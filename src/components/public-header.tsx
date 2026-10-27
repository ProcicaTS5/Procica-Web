import Link from "next/link";
import { ArrowUpRight, HardHat } from "lucide-react";

export function PublicHeader() {
  return <header className="header"><div className="container nav course-nav"><Link className="wordmark" href="/" aria-label="PROCICATS5, inicio"><span className="brand-icon"><HardHat size={26}/></span><span>PROCICA<span className="brand-red">TS5</span><small>CAPACITACIÓN QUE TRANSFORMA</small></span></Link><nav aria-label="Navegación de cursos"><Link href="/cursos/">Todos los cursos</Link><Link className="button button-small" href="/#contacto">Contactar <ArrowUpRight size={16}/></Link></nav></div></header>;
}
