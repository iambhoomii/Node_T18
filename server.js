const jwt = require("jsonwebtoken");
const authenticateSocket = require("./auth");
const setupRedisAdapter = require("./redis");

require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.get("/", (req, res) => {
  res.send("Task 18 WebSocket Server Running");
});

io.use(authenticateSocket);
const messageHistory = [];

io.on("connection", (socket) => {
  console.log(`User ${socket.user.username} connected`);

  socket.on("joinRoom", (room) => {
    socket.join(room);

    socket.emit("joined", `Joined room: ${room}`);

    console.log(`${socket.user.username} joined ${room}`);
  });

  socket.on("recoverMessages", (room) => {
  const messages = messageHistory.filter(msg => msg.room === room);
  socket.emit("messageHistory", messages);
});

socket.on("sendMessage", ({ room, message }) => {
  const msg = {
    user: socket.user.username,
    room,
    message,
    time: new Date()
  };

  messageHistory.push(msg);

  // Keep only the latest 100 messages
  if (messageHistory.length > 100) {
    messageHistory.shift();
  }

  io.to(room).emit("newMessage", msg);
});

  socket.on("disconnect", () => {
    console.log(`${socket.user.username} disconnected`);
  });
});

const PORT = process.env.PORT || 3000;

app.get("/token", (req, res) => {
  const token = jwt.sign(
    {
      id: 1,
      username: "Bhoomi"
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h"
    }
  );

  res.json({ token });
});

setupRedisAdapter(io).catch(console.error);

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});  