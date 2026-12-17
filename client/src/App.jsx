import { useState } from 'react';
import './App.css';

function App() {
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: '¡Hola! Soy el asistente oficial del Estatuto Orgánico de la UASD. ¿Qué deseas consultar?'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setMessages((prev) => [...prev, { sender: 'user', text: userMessage }]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage })
      });

      const data = await response.json();

      if (data.success) {
        setMessages((prev) => [...prev, { sender: 'bot', text: data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { sender: 'bot', text: `Error: ${data.error || 'No se pudo obtener respuesta.'}` }
        ]);
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: 'Error de conexión con el servidor. Verifica que esté encendido.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '700px', margin: '2rem auto', fontFamily: 'sans-serif', padding: '0 1rem' }}>
      <h1 style={{ color: '#003366', textAlign: 'center' }}>Chatbot Estatuto Orgánico UASD</h1>

      <div
        style={{
          border: '1px solid #ccc',
          borderRadius: '8px',
          padding: '1rem',
          height: '420px',
          overflowY: 'auto',
          backgroundColor: '#f9f9f9',
          marginBottom: '1rem'
        }}
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              textAlign: msg.sender === 'user' ? 'right' : 'left',
              marginBottom: '0.8rem'
            }}
          >
            <span
              style={{
                display: 'inline-block',
                padding: '0.6rem 1rem',
                borderRadius: '12px',
                maxWidth: '80%',
                whiteSpace: 'pre-wrap',
                backgroundColor: msg.sender === 'user' ? '#003366' : '#e2e8f0',
                color: msg.sender === 'user' ? '#fff' : '#111'
              }}
            >
              {msg.text}
            </span>
          </div>
        ))}
        {loading && <p style={{ color: '#666', fontStyle: 'italic' }}>Consultando el Estatuto...</p>}
      </div>

      <form onSubmit={handleSend} style={{ display: 'flex', gap: '0.5rem' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe tu pregunta sobre el Estatuto de la UASD..."
          style={{ flex: 1, padding: '0.75rem', borderRadius: '6px', border: '1px solid #ccc' }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#003366',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          Enviar
        </button>
      </form>
    </div>
  );
}

export default App;