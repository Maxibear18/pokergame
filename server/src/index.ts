import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: "*"
  }
});

app.get("/", (_req, res) => {
  res.send("Poker game server is running");
});

io.on("connection", (socket) => {
  // Placeholder for later: join table, broadcast game state, handle actions, etc.
  // For now we just log connections so we know the real-time layer is alive.
  // eslint-disable-next-line no-console
  console.log("Client connected", socket.id);

  socket.on("disconnect", () => {
    // eslint-disable-next-line no-console
    console.log("Client disconnected", socket.id);
  });
});

const PORT = process.env.PORT || 4000;

httpServer.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Poker server listening on port ${PORT}`);
});


