// Import Express
const express = require("express");

// Import CORS
const cors = require("cors");

// Create Express App
const app = express();

// =========================
// Middleware
// =========================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =========================
// Import Routes
// =========================
const authRoutes = require("./routes/authRoutes");
const projectRoutes = require("./routes/projectRoutes");
const taskRoutes = require("./routes/taskRoutes");
const projectMemberRoutes = require("./routes/projectMemberRoutes");
const commentRoutes = require("./routes/commentRoutes");
const activityRoutes = require("./routes/activityRoutes");
const attachmentRoutes = require("./routes/attachmentRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const rcaRoutes = require("./routes/rcaRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");

// =========================
// API Routes
// =========================
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/project-members", projectMemberRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/activity", activityRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api/attachments", attachmentRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/rca", rcaRoutes);
app.use("/api/analytics", analyticsRoutes);

// =========================
// Home Route
// =========================
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to TeamFlow Backend API"
    });
});

// =========================
// Health Check Route
// =========================
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "Server Running Successfully",
        uptime: process.uptime()
    });
});

// =========================
// Invalid Route Handler
// =========================
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API Route Not Found"
    });
});

module.exports = app;