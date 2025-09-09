import "../css/index.css";
import "../css/nosotros.css";

export default function Nosotros() {
  return (
    <main className="nosotros-main">
      {/* Intro */}
      <section className="intro-nosotros">
        <h2>¿Quiénes somos?</h2>
        <p>
          En Librisfera, creemos que cada libro abre un mundo nuevo. Nuestra biblioteca nació con el propósito de crear un espacio donde el conocimiento y la imaginación se encuentren. Desde nuestros inicios en Arequipa, nos hemos dedicado a compartir historias que inspiran, educan y transforman.
        </p>
      </section>

      {/* Misión y visión */}
      <section className="mision-vision">
        <div className="card">
          <h3>Misión</h3>
          <p>
            Fomentar el amor por la lectura y brindar acceso libre y equitativo a obras de valor cultural, académico y personal.
          </p>
        </div>
        <div className="card">
          <h3>Visión</h3>
          <p>
            Ser un referente bibliotecario innovador y accesible, impulsando una comunidad lectora conectada por el conocimiento.
          </p>
        </div>
      </section>

      {/* Historia */}
      <section className="historia-nosotros">
        <h2>Nuestra historia</h2>
        <ul className="timeline">
          <li>
            <strong>2023:</strong> Se gesta la idea de una biblioteca digital inclusiva.
          </li>
          <li>
            <strong>2024:</strong> Se lanza Librisfera con un catálogo curado de libros clásicos y contemporáneos.
          </li>
          <li>
            <strong>2025:</strong> Se incorpora un servicio personalizado de recomendación y atención a estudiantes.
          </li>
        </ul>
      </section>
    </main>
  );
}
