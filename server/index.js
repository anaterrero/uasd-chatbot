require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { preguntarAlEstatuto } = require("./services/geminiService");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/api/status", (req, res) => {
  res.json({
    success: true,
    message: "Servidor del UASD Chatbot funcionando correctamente.",
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message || !message.trim()) {
      return res.status(400).json({ success: false, error: "El mensaje está vacío." });
    }

    const reply = await preguntarAlEstatuto(message);
    res.json({ success: true, reply });
  } catch (error) {
    console.error("Error al consultar Gemini:", error);
    res.status(500).json({
      success: false,
      error: "Ocurrió un error al procesar la consulta con el Estatuto.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor iniciado en el puerto ${PORT}`);
});