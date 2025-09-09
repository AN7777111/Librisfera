import { useEffect, useState } from "react";
import "./index.css"; // importa tu CSS adaptado

export default function Home() {
  const [productos, setProductos] = useState([]);

  // Simulación de carga de productos (puedes luego traer de una API o JSON)
  useEffect(() => {
    fetch("/Data/Productos.json") // si lo copias en public/Data/Productos.json
      .then((res) => res.json())
      .then((data) => setProductos(data))
      .catch((err) => console.error("Error cargando productos:", err));
  }, []);

  return (
    <div>
      {/* HEADER */}
      <header>
        <div className="logo">
          <img src="/Multimedia/IMG/Logo.png" alt="Logo de Librisfera" />
          <h1>Librisfera</h1>
        </div>
        <nav>
          <ul className="nav-links">
            <li><a href="/">Inicio</a></li>
            <li><a href="/catalogo">Catálogo</a></li>
            <li><a href="/servicios">Servicios</a></li>
            <li><a href="/nosotros">Sobre Nosotros</a></li>
            <li><a href="/contacto">Contacto</a></li>
          </ul>
        </nav>
      </header>

      <div className="container">
        {/* Sidebar */}
        <aside className="sidebar">
          <h3>Explora Librisfera</h3>
          <ul>
            <li><a href="/catalogo">Catálogo</a></li>
            <li><a href="/servicios">Servicios</a></li>
            <li><a href="/nosotros">Sobre Nosotros</a></li>
            <li><a href="/contacto">Contacto</a></li>
          </ul>
        </aside>

        {/* Main */}
        <main>
          {/* Hero */}
          <section className="hero">
            <h2>Explora mundos infinitos, una página a la vez.</h2>
            <p>
              Bienvenido a Librisfera, tu universo de lectura, conocimiento y
              exploración digital.
            </p>
            <img
              src="/Multimedia/IMG/Img 01.png"
              alt="Lectura y exploración"
            />
          </section>

          {/* Productos */}
          <section>
            <h2 className="section-title">Nuestros Productos</h2>
            <div id="productos-container" className="grid-container">
              {productos.map((prod) => (
                <div key={prod.id} className="producto-card">
                  <img src={prod.imagen} alt={prod.nombre} />
                  <h4>{prod.nombre}</h4>
                  <p>{prod.descripcion}</p>
                  <span className="precio">S/ {prod.precio.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Formulario */}
          <section className="formulario">
            <h3>Suscríbete a nuestro boletín</h3>
            <form>
              <label htmlFor="nombre">Nombre:</label>
              <input type="text" id="nombre" required />

              <label htmlFor="email">Correo electrónico:</label>
              <input type="email" id="email" required />

              <label htmlFor="interes">Intereses:</label>
              <select id="interes">
                <option value="ficcion">Ficción</option>
                <option value="historia">Historia</option>
                <option value="ciencia">Ciencia</option>
                <option value="autoayuda">Autoayuda</option>
              </select>

              <button type="submit">Suscribirme</button>
            </form>
          </section>
        </main>
      </div>

      {/* Footer */}
      <footer>
        <p>© 2025 Librisfera. Todos los derechos reservados.</p>
        <ul className="footer-links">
          <li>
            <a href="/Multimedia/DOCs/Términos y Condiciones de Uso – Librisfera.pdf">
              Términos y condiciones
            </a>
          </li>
          <li>
            <a href="/Multimedia/DOCs/Política de Privacidad – Librisfera.pdf">
              Política de uso de datos
            </a>
          </li>
          <li>
            <a href="/Multimedia/DOCs/Libro de Reclamaciones Virtual.pdf">
              Libro de Reclamaciones
            </a>
          </li>
          <li><a href="#">Facebook</a></li>
          <li><a href="#">Instagram</a></li>
        </ul>
      </footer>
    </div>
  );
}
