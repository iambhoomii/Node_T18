const { io } = require("socket.io-client");

const token ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJCaG9vbWkiLCJpYXQiOjE3ODQ5NTMwNzYsImV4cCI6MTc4NDk1NjY3Nn0.Pjp-95Vi-D27elYxrA7h688Mj3cOFUf50o_eLvJ6WHE";

console.log("Starting client...");

const socket = io("http://localhost:3000", {
  auth: {
    token
  },
  transports: ["websocket"],
  reconnection: true,
  timeout: 5000
});

socket.on("connect", () => {
  console.log("✅ Connected:", socket.id);

  socket.emit("joinRoom", "general");

  socket.emit("sendMessage", {
    room: "general",
    message: "Hello from client!"
  });

  socket.emit("recoverMessages", "general");
});

socket.on("connect_error", (err) => {
  console.log("❌ Connection Error:", err.message);
});

socket.on("disconnect", (reason) => {
  console.log("Disconnected:", reason);
});

socket.on("joined", (msg) => {
  console.log(msg);
});

socket.on("newMessage", (msg) => {
  console.log("New Message:", msg);
});

socket.on("messageHistory", (messages) => {
  console.log("Recovered:", messages);
});