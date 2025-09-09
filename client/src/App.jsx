import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Pages/Home";
import Catalogo from "./Pages/catalogo";
import Servicios from "./Pages/servicios";
import Nosotros from "./Pages/nosotros";
import Contacto from "./Pages/contacto";

export default function App() {
  return (
    <Router>
      <div>
        {/* Header */}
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

        {/* Contenido dinámico */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>

        {/* Footer */}
        <footer>
          <p>© 2025 Librisfera. Todos los derechos reservados.</p>
          <ul className="footer-links">
            <li>
              <a href="/Multimedia/DOCs/Términos y Condiciones de Uso – Librisfera.pdf" target="_blank" rel="noopener noreferrer">
                Términos y condiciones
              </a>
            </li>
            <li>
              <a href="/Multimedia/DOCs/Política de Privacidad – Librisfera.pdf" target="_blank" rel="noopener noreferrer">
                Política de uso de datos
              </a>
            </li>
            <li>
              <a href="/Multimedia/DOCs/Libro de Reclamaciones Virtual.pdf" target="_blank" rel="noopener noreferrer">
                Libro de Reclamaciones
              </a>
            </li>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">Instagram</a></li>
          </ul>
        </footer>
      </div>
    </Router>
  );
}
