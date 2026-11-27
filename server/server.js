const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const { createRoom } = require("./roomManager");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

app.use(express.static("client"));

io.on("connection", (socket) => {
  console.log(`접속: ${socket.id}`);

socket.on("createRoom", (data) => {
    console.log("방 생성 요청", data);
});

socket.on("joinRoom", (data) => {
    console.log("방 참가 요청", data);
});

  socket.on("disconnect", () => {
    console.log(`퇴장: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`서버 실행 중 : ${PORT}`);
});