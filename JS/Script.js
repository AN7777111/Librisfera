async function cargarProductos() {
  try {
    const response = await fetch('Data/Productos.json'); 
    if (!response.ok) {
      throw new Error('Error al cargar el archivo JSON');
    }
    const productos = await response.json();

    const container = document.getElementById('productos-container');
    container.innerHTML = '';

    productos.forEach(producto => {
      const card = document.createElement('div');
      card.classList.add('producto-card');
      card.innerHTML = `
        <img src="${producto.imagen}" alt="${producto.nombre}">
        <h3>${producto.nombre}</h3>
        <p>${producto.descripcion}</p>
        <p class="precio">$${producto.precio}</p>
      `;
      container.appendChild(card);
    });

  } catch (error) {
    console.error('Error:', error);
  }
}

cargarProductos();
