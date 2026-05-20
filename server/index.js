import express from "express";
import cors from "cors";
import { Server } from "socket.io";
import http from "http";
import { log } from "console";

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

io.on("connection", (socket) => {
  log("User Connected: ", socket.id);

  socket.on("send_message", (data) => {
    console.log(data);
    io.emit("recieve_message", data);
  });

  socket.on("disconnect", () => {
    log("User Disconnected", socket.id);
  });
});

server.listen(3300, () => {
  log(`http://localhost:3300`);
});
