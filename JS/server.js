// JS/server.js
const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3000;

// permitir CORS
app.use(cors());

// servir archivos estáticos desde la raíz del proyecto (donde están index.html, catalogo.html, CSS, Multimedia, JS)
app.use(express.static(path.join(__dirname, "..")));

// Ruta para devolver catalogo.json (Data/catalogo.json)
app.get("/api/catalogo", (req, res) => {
  const jsonPath = path.join(__dirname, "..", "Data", "catalogo.json");
  fs.readFile(jsonPath, "utf8", (err, data) => {
    if (err) {
      console.error("Error leyendo JSON:", err);
      return res.status(500).json({ error: "Error al leer catálogo" });
    }
    try {
      const parsed = JSON.parse(data);
      res.json(parsed);
    } catch (parseErr) {
      console.error("JSON inválido:", parseErr);
      res.status(500).json({ error: "JSON inválido" });
    }
  });
});

app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
