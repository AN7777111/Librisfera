import { useEffect, useState } from "react";
import "./catalogo.css";

export default function Catalogo() {
  const [libros, setLibros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/api/catalogo")
      .then((res) => {
        if (!res.ok) throw new Error("Error HTTP: " + res.status);
        return res.json();
      })
      .then((data) => {
        setLibros(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Cargando catálogo...</p>;
  if (error) return <p>❌ Error: {error}</p>;

  return (
    <div className="catalogo">
      <h2>Catálogo de libros</h2>
      <div className="grid-catalogo">
        {libros.map((libro) => (
          <div key={libro.id} className="card">
            <img src={`/${libro.imagen}`} alt={libro.nombre} />
            <h4>{libro.nombre}</h4>
            <p><em>{libro.autor}</em></p>
            <p>{libro.descripcion}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
