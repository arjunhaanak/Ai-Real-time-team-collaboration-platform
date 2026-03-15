const express = require("express");
const http = require("http");
const cors = require("cors");
require("dotenv").config();
const initSocket = require("./config/socket");
const pool = require("./config/db");

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Socket.io
const io = initSocket(server);

// Routes
const authRoutes = require("./routes/authRoutes");
// const workspaceRoutes = require("./routes/workspaceRoutes");
// const messageRoutes = require("./routes/messageRoutes");
// const taskRoutes = require("./routes/taskRoutes");

app.use("/api/auth", authRoutes);
// app.use("/api/workspaces", workspaceRoutes);
// app.use("/api/messages", messageRoutes);
// app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send("Real-Time Team Collaboration API is running...");
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send({ error: "Something went wrong!" });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
