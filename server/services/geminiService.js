const fs = require("fs");
const path = require("path");
const pdfParse = require("pdf-parse");
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

let estatutoTextoCache = null;

async function obtenerTextoEstatuto() {
  if (estatutoTextoCache) return estatutoTextoCache;

  const rutaPdf = path.join(__dirname, "../documents/ESTATUTO-ORGANICO-UASD.pdf");
  const buffer = fs.readFileSync(rutaPdf);
  const data = await pdfParse(buffer);
  estatutoTextoCache = data.text;
  return estatutoTextoCache;
}

async function preguntarAlEstatuto(pregunta) {
  const textoEstatuto = await obtenerTextoEstatuto();

  const prompt = `Eres un asistente oficial de la Universidad Autónoma de Santo Domingo (UASD).
Responde la pregunta del usuario basándote EXCLUSIVAMENTE en el siguiente texto del Estatuto Orgánico de la UASD.
Cita los artículos o capítulos correspondientes cuando estén disponibles. Si la información no aparece en el documento, indícalo con claridad.

ESTATUTO ORGÁNICO DE LA UASD:
${textoEstatuto}

PREGUNTA DEL USUARIO:
${pregunta}`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return response.text;
}

module.exports = { preguntarAlEstatuto };