import { Link } from "react-router-dom";
import "../css/index.css";

export default function Header() {
  return (
    <header>
      <div className="logo">
        <img src="/Multimedia/IMG/Logo.png" alt="Logo de Librisfera" />
        <h1>Librisfera</h1>
      </div>
      <nav>
        <ul className="nav-links">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/catalogo">Catálogo</Link></li>
          <li><Link to="/servicios">Servicios</Link></li>
          <li><Link to="/nosotros">Sobre Nosotros</Link></li>
          <li><Link to="/contacto">Contacto</Link></li>
        </ul>
      </nav>
    </header>
  );
}
