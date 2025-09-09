import { useEffect, useState } from "react";
import "../css/index.css";

export default function Home() {
  const [productos, setProductos] = useState([]);

  
  useEffect(() => {
    fetch("/Data/Productos.json") 
      .then((res) => res.json())
      .then((data) => setProductos(data))
      .catch((err) => console.error("Error cargando productos:", err));
  }, []);

  return (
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
  );
}
