import "../css/index.css";
import "../css/contacto.css";

export default function Contacto() {
  return (
    <div className="container contacto-container">
      <main className="contacto-main">
        {/* Formulario */}
        <section className="form-contacto">
          <h2>Contáctanos</h2>
          <p>
            ¿Tienes alguna duda, sugerencia o comentario? Escríbenos, nos encantaría leerte.
          </p>
          <form onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="nombre">Nombre completo:</label>
            <input type="text" id="nombre" name="nombre" required />

            <label htmlFor="email">Correo electrónico:</label>
            <input type="email" id="email" name="email" required />

            <label htmlFor="asunto">Asunto:</label>
            <input type="text" id="asunto" name="asunto" required />

            <label htmlFor="mensaje">Mensaje:</label>
            <textarea id="mensaje" name="mensaje" rows="5" required></textarea>

            <button type="submit">Enviar mensaje</button>
          </form>
        </section>

        {/* Información de contacto */}
        <aside className="info-contacto">
          <h3>Información de contacto</h3>
          <p><strong>Correo:</strong> contacto@librisfera.com</p>
          <p><strong>Teléfono:</strong> +51 987 654 321</p>
          <p><strong>Dirección:</strong> Av. Imaginaria 123, Arequipa, Perú</p>
          <p><strong>Horario:</strong> Lunes a Viernes, 9:00 a.m. – 6:00 p.m.</p>
        </aside>
      </main>
    </div>
  );
}
