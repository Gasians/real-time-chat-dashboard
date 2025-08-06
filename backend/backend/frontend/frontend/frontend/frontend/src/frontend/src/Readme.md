 Setup & Run
1️⃣ Install Dependencies
Make sure you have Node.js v18+ (v20 recommended).

From the root folder:

bash
Copy
Edit
npm install
npm run install-all
This installs packages for both backend and frontend.

2️⃣ Start the App
bash
Copy
Edit
npm start
This will run both backend and frontend together using concurrently:

Backend API → http://localhost:3001

Frontend UI → http://localhost:5173

🔌 API Endpoints
GET /api/messages → Returns the last 5 messages.

💬 WebSocket Events
The backend sends:

{ type: "typing", user: "..." } → Show typing indicator.

{ type: "message", data: { ... } } → New chat message.

🛠 Technologies Used
Backend
Node.js + Express

WebSocket (ws)

CORS

Frontend
React

Vite

Fetch API

WebSocket

📸 Demo
When you open the frontend, it fetches the last 5 messages.

The WebSocket connection updates with:

"Charlie is typing..." for 3 seconds.

A new message from Charlie.

Messages list updates live without refreshing.