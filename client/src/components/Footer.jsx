import "../css/index.css";

export default function Footer() {
  return (
    <footer>
      <p>© 2025 Librisfera. Todos los derechos reservados.</p>
      <ul className="footer-links">
        <li><a href="/Multimedia/DOCs/Términos y Condiciones de Uso – Librisfera.pdf">Términos y condiciones</a></li>
        <li><a href="/Multimedia/DOCs/Política de Privacidad – Librisfera.pdf">Política de uso de datos</a></li>
        <li><a href="/Multimedia/DOCs/Libro de Reclamaciones Virtual.pdf">Libro de Reclamaciones</a></li>
        <li><a href="#">Facebook</a></li>
        <li><a href="#">Instagram</a></li>
      </ul>
    </footer>
  );
}
