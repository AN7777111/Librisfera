document.addEventListener("DOMContentLoaded", async () => {
  const loading = document.getElementById("loading");
  const container = document.getElementById("catalogo-container");


  const API_BASE = "http://localhost:3000";
  const API_URL = `${API_BASE}/api/catalogo`;

  try {
    console.log(`-> Intentando fetch ${API_URL} ...`);
    const res = await fetch(API_URL);
    console.log("Respuesta fetch:", res);

    if (!res.ok) {
      const texto = await res.text().catch(() => "<no response body>");
      console.error("Fetch falló. Status:", res.status, res.statusText, "Body:", texto);
      if (loading) loading.textContent = `Error al cargar: ${res.status} ${res.statusText}`;
      return;
    }

    const libros = await res.json().catch(err => {
      console.error("Error parseando JSON:", err);
      if (loading) loading.textContent = "Error: JSON inválido.";
      throw err;
    });

    if (loading) loading.style.display = "none";

    if (!Array.isArray(libros) || libros.length === 0) {
      container.innerHTML = "<p>No hay libros para mostrar.</p>";
      console.warn("Array de libros vacío o no es array:", libros);
      return;
    }

    libros.forEach(libro => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
        <div class="card-img"><img src="${libro.imagen}" alt="${escapeHtml(libro.nombre)}"></div>
        <div class="card-body">
          <h4>${escapeHtml(libro.nombre)}</h4>
          <p class="autor">${escapeHtml(libro.autor)}</p>
          <p class="desc">${escapeHtml(libro.descripcion)}</p>
        </div>
      `;
      container.appendChild(card);
    });

    console.log("Catálogo renderizado, libros:", libros.length);
  } catch (error) {
    console.error("Error cargando catálogo (catch):", error);
    if (loading) loading.textContent = "Error al cargar los libros.";
  }
});

// pequeña función para sanear texto antes de inyectarlo en HTML
function escapeHtml(text) {
  if (!text) return "";
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
