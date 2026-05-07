import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { createServer } from "http";
import { Server } from "socket.io";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  // Socket.io connection handling
  io.on("connection", (socket) => {
    console.log(`Node connected: ${socket.id}`);

    socket.on("disconnect", () => {
      console.log(`Node disconnected: ${socket.id}`);
    });

    // Example: Broadcast a message to all connected clients
    socket.on("send_notification", (data) => {
      io.emit("notification", {
        id: Math.random().toString(36).substr(2, 9),
        time: new Date().toISOString(),
        ...data
      });
    });
  });

  // Interval to simulate periodic system alerts
  setInterval(() => {
    io.emit("notification", {
      id: Math.random().toString(36).substr(2, 9),
      type: "system",
      title: "Core Stability",
      message: "Neural processing at 98.4% efficiency.",
      time: new Date().toISOString()
    });
  }, 30000);

  // Middleware for parsing JSON
  app.use(express.json());

  // Logging middleware
  app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
  });

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // Example API route for subscription status (mocking RevenueCat/Stripe)
  app.get("/api/subscription/status", (req, res) => {
    res.json({ premium: true, plan: "pro" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
