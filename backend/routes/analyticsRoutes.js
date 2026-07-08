const express = require("express");
const router = express.Router();

console.log("Analytics Routes Loaded");

const analyticsController = require("../controller/analyticsController");

// Dashboard Summary
router.get("/", analyticsController.dashboardSummary);   // <-- ADD THIS
router.get("/summary", analyticsController.dashboardSummary);

// Task Status
router.get("/task-status", analyticsController.taskStatus);

// Task Priority
router.get("/task-priority", analyticsController.taskPriority);

// Project Progress
router.get("/project-progress", analyticsController.projectProgress);

// Recent Activities
router.get("/recent-activities", analyticsController.recentActivities);

module.exports = router;