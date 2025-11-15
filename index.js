const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("user-message", (data) => {
    console.log("Message:", data.text, " From:", data.senderId);

    // Broadcast message to all clients
    io.emit("message", data);
  });
});

server.listen(9000, () => {
  console.log("Server running on port 9000");
});
