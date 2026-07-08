const express = require("express");

const router = express.Router();

const notificationController = require("../controller/notificationController");

// Get All Notifications
router.get("/", notificationController.getNotifications);

// Create Notification
router.post("/", notificationController.createNotification);

// Mark Notification as Read
router.put("/:id/read", notificationController.markAsRead);

// Delete Notification
router.delete("/:id", notificationController.deleteNotification);

module.exports = router;