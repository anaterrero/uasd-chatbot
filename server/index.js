
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración del servidor
app.use(cors());
app.use(express.json());

// Ruta principal para comprobar el servidor
app.get("/api/status", (req, res) => {
  res.json({
    success: true,
    message: "Servidor del UASD Chatbot funcionando correctamente."
  });
});

// Iniciar servidor
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor iniciado en el puerto ${PORT}`);
});
