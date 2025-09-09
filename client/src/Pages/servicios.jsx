import "../css/index.css";
import "../css/servicios.css";

export default function Servicios() {
  const servicios = [
    {
      img: "/Multimedia/IMG/icono 1.png",
      titulo: "Préstamo de libros",
      desc: "Solicita libros físicos y digitales desde cualquier parte del país.",
    },
    {
      img: "/Multimedia/IMG/icono 2.png",
      titulo: "Sala de lectura",
      desc: "Ambiente acogedor para estudiar, leer o relajarte con una buena novela.",
    },
    {
      img: "/Multimedia/IMG/icono 3.png",
      titulo: "Eventos y talleres",
      desc: "Clubes de lectura, charlas con autores, talleres creativos y más.",
    },
    {
      img: "/Multimedia/IMG/icono 4.png",
      titulo: "Asesoría académica",
      desc: "Orientación en investigación, redacción, referencias y recursos académicos.",
    },
    {
      img: "/Multimedia/IMG/icono5.png",
      titulo: "Club de lectura virtual",
      desc: "Únete a lectores de todo el país y participa en encuentros semanales.",
    },
    {
      img: "/Multimedia/IMG/icono 6.png",
      titulo: "Donación de libros",
      desc: "Comparte cultura donando libros que ya no uses.",
    },
    {
      img: "/Multimedia/IMG/icono 7.png",
      titulo: "Recomendaciones personalizadas",
      desc: "Recibe sugerencias basadas en tus intereses y hábitos de lectura.",
    },
    {
      img: "/Multimedia/IMG/icono 8.png",
      titulo: "Acceso a bases académicas",
      desc: "Consulta papers, tesis, revistas científicas y más.",
    },
  ];

  return (
    <main className="servicios-main">
      <h2>Nuestros Servicios</h2>
      <div className="servicios-grid">
        {servicios.map((s, i) => (
          <div key={i} className="servicio-card">
            <img src={s.img} alt={s.titulo} />
            <h3>{s.titulo}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
