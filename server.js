import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import usersRouter from "./routes/users.js";
import { activitiesRouter } from "./routes/activities.js";
import registrationsRouter from "./routes/registrations.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.json({
    status: "Backend Running",
    database: "Supabase",
    routes: [
      "/users",
      "/activities",
      "/registrations"
    ]
  });
});

// Routes
app.use("/users", usersRouter);
app.use("/activities", activitiesRouter);
app.use("/registrations", registrationsRouter);

// 404
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found"
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    error: "Server Error",
    details: err.message
  });
});

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running → http://localhost:${PORT}`);
});