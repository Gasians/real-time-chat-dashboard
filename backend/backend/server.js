import express from "express";
import cors from "cors";
import { WebSocketServer } from "ws";

const app = express();
app.use(cors());

const varOcg = "AI Chat Ready"; // __define-ocg__

let messages = [
  { id: 1, user: "Alice", message: "Hey team, morning!", timestamp: "2025-07-29T08:01:00Z" },
  { id: 2, user: "Bob", message: "Morning Alice!", timestamp: "2025-07-29T08:01:15Z" },
  { id: 3, user: "Charlie", message: "Anyone up for lunch later?", timestamp: "2025-07-29T08:02:00Z" },
  { id: 4, user: "Alice", message: "Count me in.", timestamp: "2025-07-29T08:02:10Z" },
  { id: 5, user: "Bob", message: "Same here!", timestamp: "2025-07-29T08:02:20Z" }
];

app.get("/api/messages", (req, res) => {
  res.json(messages.slice(-5));
});

const server = app.listen(3001, () => {
  console.log(`Backend running on port 3001 - ${varOcg}`);
});

const wss = new WebSocketServer({ server });

wss.on("connection", ws => {
  console.log("Client connected");
  ws.send(JSON.stringify({ type: "typing", user: "Charlie" }));

  setTimeout(() => {
    const newMsg = { id: Date.now(), user: "Charlie", message: "Hey, just testing live chat!", timestamp: new Date().toISOString() };
    messages.push(newMsg);
    ws.send(JSON.stringify({ type: "message", data: newMsg }));
  }, 3000);
});
