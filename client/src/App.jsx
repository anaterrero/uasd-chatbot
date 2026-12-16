
import { useState } from "react";
import {
  GraduationCap,
  Send,
  Bot,
  User,
  BookOpen,
  Sparkles,
  MessageCircle,
  Trash2
} from "lucide-react";

import "./index.css";

const preguntas = [
  "¿Qué es la UASD?",
  "¿Cuál es la misión de la universidad?",
  "¿Qué establece sobre la autonomía universitaria?",
  "¿Qué es el Claustro Mayor?",
  "¿Cuáles son las funciones del Rector?",
  "¿Cuáles son los derechos y deberes de los estudiantes?"
];

function App() {
  const [mensajes, setMensajes] = useState([
    {
      tipo: "bot",
      texto: "¡Hola! Soy el asistente virtual del Estatuto Orgánico de la UASD. Estoy aquí para ayudarte a consultar y comprender sus disposiciones. ¿Qué deseas saber?"
    }
  ]);

  const [pregunta, setPregunta] = useState("");

  function enviarPregunta(texto = pregunta) {
    const consulta = texto.trim();

    if (!consulta) return;

    setMensajes((anteriores) => [
      ...anteriores,
      { tipo: "usuario", texto: consulta },
      {
        tipo: "bot",
        texto: "¡Gracias por tu pregunta! Estamos preparando la conexión con Gemini para consultar el Estatuto Orgánico y ofrecerte una respuesta fundamentada en el documento oficial."
      }
    ]);

    setPregunta("");
  }

  function nuevaConversacion() {
    setMensajes([
      {
        tipo: "bot",
        texto: "¡Hola! Soy el asistente virtual del Estatuto Orgánico de la UASD. ¿En qué puedo ayudarte?"
      }
    ]);
  }

  return (
    <div className="app-container">

      <header className="header">
        <div className="brand">
          <div className="logo">
            <GraduationCap size={30} />
          </div>

          <div>
            <h1>UASD Chatbot</h1>
            <span>Asistente del Estatuto Orgánico</span>
          </div>
        </div>

        <button
          className="new-chat"
          onClick={nuevaConversacion}
        >
          <Trash2 size={17} />
          Nueva conversación
        </button>
      </header>

      <main className="main-content">

        <section className="welcome">
          <div className="welcome-icon">
            <BookOpen size={30} />
          </div>

          <h2>¡Bienvenido al asistente virtual UASD!</h2>

          <p>
            Consulta información sobre el Estatuto Orgánico
            de la Universidad Autónoma de Santo Domingo.
          </p>

          <div className="status">
            <span className="status-dot"></span>
            Consulta documental disponible próximamente
          </div>
        </section>

        {mensajes.length === 1 && (
          <section className="suggestions">
            <h3>
              <Sparkles size={19} />
              Preguntas sugeridas
            </h3>

            <div className="questions-grid">
              {preguntas.map((item, index) => (
                <button
                  key={index}
                  className="question-card"
                  onClick={() => enviarPregunta(item)}
                >
                  <MessageCircle size={18} />
                  <span>{item}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="chat-section">
          <div className="chat-title">
            <h3>Conversación</h3>
            <span>{mensajes.length} mensajes</span>
          </div>

          <div className="messages">
            {mensajes.map((mensaje, index) => (
              <div
                key={index}
                className={`message ${mensaje.tipo}`}
              >
                <div className="avatar">
                  {mensaje.tipo === "bot" ? (
                    <Bot size={21} />
                  ) : (
                    <User size={21} />
                  )}
                </div>

                <div className="message-content">
                  <strong>
                    {mensaje.tipo === "bot" ? "UASD Chatbot" : "Tú"}
                  </strong>
                  <p>{mensaje.texto}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <form
          className="input-area"
          onSubmit={(e) => {
            e.preventDefault();
            enviarPregunta();
          }}
        >
          <input
            type="text"
            placeholder="Escribe tu pregunta sobre el Estatuto..."
            value={pregunta}
            onChange={(e) => setPregunta(e.target.value)}
          />

          <button type="submit" disabled={!pregunta.trim()}>
            <Send size={20} />
            <span>Enviar</span>
          </button>
        </form>

        <p className="disclaimer">
          Las respuestas definitivas estarán fundamentadas
          exclusivamente en el Estatuto Orgánico de la UASD.
        </p>

      </main>

      <footer>
        Proyecto académico · Laboratorio de Lenguaje de Programación III
      </footer>

    </div>
  );
}

export default App;
