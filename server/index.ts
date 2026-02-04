import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/auth.ts";
import profileRoutes from "./routes/profile.ts";
import userRoutes from "./routes/users.ts";
import eventRoutes from "./routes/events.ts";
import orderRoutes from "./routes/orders.ts";
import enrollmentRoutes from "./routes/enrollments.ts";
import consultationRoutes from "./routes/consultations.ts";
import notificationRoutes from "./routes/notifications.ts";
import slotRoutes from "./routes/slots.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API Routes
  app.use("/api/auth", authRoutes);
  app.use("/api/profile", profileRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/events", eventRoutes);
  app.use("/api/orders", orderRoutes);
  app.use("/api/enrollments", enrollmentRoutes);
  app.use("/api/consultations", consultationRoutes);
  app.use("/api/notifications", notificationRoutes);
  app.use("/api/slots", slotRoutes);

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
