import "dotenv/config";

import express from "express";
import cors from "cors";

// import sessionMiddleware from "./config/session.js";

// import authRoutes from "./routes/auth.routes.js";
// import userRoutes from "./routes/user.routes.js";
// import adminRoutes from "./routes/admin.routes.js";

import projectRoutes from "./routes/project.route.js";

const app = express();
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "X-CSRF-Token"],
  }),
);

app.use(express.json());

// app.use(sessionMiddleware);

// app.use("/api/auth", authRoutes);
// app.use("/api/users", userRoutes);
// app.use("/api/admin", adminRoutes);

// Project Routes
app.use("/api/projects", projectRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Express server is running",
  });
});

export default app;
