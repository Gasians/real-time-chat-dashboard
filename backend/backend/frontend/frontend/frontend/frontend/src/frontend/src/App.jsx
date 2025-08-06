import { useEffect, useState } from "react";

export default function App() {
  const [messages, setMessages] = useState([]);
  const [typingUser, setTypingUser] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3001/api/messages")
      .then(res => res.json())
      .then(data => setMessages(data));

    const ws = new WebSocket("ws://localhost:3001");
    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.type === "typing") setTypingUser(msg.user);
      if (msg.type === "message") {
        setMessages(prev => [...prev, msg.data]);
        setTypingUser(null);
      }
    };
  }, []);

  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding: "1rem" }}>
      <h1>AI Chat Dashboard</h1>
      <div style={{ border: "1px solid #ccc", padding: "10px", height: "300px", overflowY: "scroll" }}>
        {messages.map(m => (
          <div key={m.id}><b>{m.user}:</b> {m.message}</div>
        ))}
        {typingUser && <div style={{ fontStyle: "italic" }}>{typingUser} is typing...</div>}
      </div>
    </div>
  );
}
