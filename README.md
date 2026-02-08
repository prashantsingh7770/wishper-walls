
# Whisper Walls 🧱✨
A location-based platform where people can leave anonymous, heartfelt messages tied to specific places.  

---
## 🔧 Quick summary

- **Frontend:** React + Vite (in `client/`)

- **Backend:** Node.js + Express (in `server/`)

- **Database:** MongoDB (local or Atlas)

---
## 📌 Requirements

- Node.js >= 18 (includes npm)
- MongoDB (local installation or MongoDB Atlas)

---
## 🗄️ MongoDB Setup (Quick)

(Mandatory step) 
1. Make sure **MongoDB** is installed and running.
	- If using **Compass**, just start MongoDB from Compass.
2. Create a new database called `whisper_walls`.
3. Update `.env` in `server/` with your connection string:
``` 
DB_CONNECTION_URI=mongodb://localhost:27017/whisper_walls
```
That’s it — the backend will handle the collections automatically.

---
## ⚙️ Backend Setup (Server)

(Optional) Create .env inside folder **server**
```
PORT=5000
DB_CONNECTION_URI=mongodb://localhost:27017/whisper_walls
ACCESS_TOKEN_SECRET=secretString
REFRESH_TOKEN_SECRET=secretString
```
By default, it runs on http://localhost:5000

(Mandatory step) Open a terminal and go to the server folder:
```bash
cd server
npm install
npm start
```

---
## 🎨 Frontend Setup (Client)

(Optional) Proxy config in the client folder inside `vite.config.js` add
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server:{
    proxy: {
      "/api":"http://localhost:5000",
    },
  },
})
```

Note: During development, requests to /api are proxied to the backend at http://localhost:5000 via Vite.

(Optional) For production, the frontend uses the VITE_API_URL from .env.
```
VITE_API_URL=http://127.0.0.1:8000/
```


(Mandatory step) Open a terminal and go to client folder
```bash
cd client
npm install
npm run dev
```
By default, it runs on http://localhost:5173


---

**Basic Project Folder structure**
```
project/
 ├─ client/   # frontend (React + Vite)
 ├─ server/   # backend (Node + Express + MongoDB)
 └─ README.md
```


