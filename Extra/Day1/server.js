const express = require("express");
const { Server } = require("socket.io");
const http = require("http");

const app = express();

const httpServer = http.createServer(app);
let count = 0
const io = new Server(httpServer);

io.on("connection", (socket) => {
    count++
  console.log("New User Joined");

  socket.emit("msg", "Welcome from socket Server");

  socket.on("gyan", (msg) => {
    console.log("client Send:", msg);
  });

  socket.broadcast.emit("txt", "new user joined");

  io.emit("announcement", "party began");
  //   socket.disconnect();
  //   console.log("Client has gone");
});

httpServer.listen(8080, () => {
  console.log("server started");
});
