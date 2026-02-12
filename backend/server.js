import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import todoRoutes from "./routes/todoRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";

import http from "http";
import { Server } from "socket.io";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API running...");
});

app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);
app.use("/api/notifications", notificationRoutes);

const PORT = process.env.PORT || 5000;

// 🔥 bikin server http untuk socket.io
const server = http.createServer(app);

// 🔥 socket.io server
export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
});

io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  // user join room berdasarkan userId
  socket.on("join", (userId) => {
    socket.join(userId);
    console.log("User join room:", userId);
  });

  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);
  });
});

// ⚠️ gunakan server.listen bukan app.listen
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
