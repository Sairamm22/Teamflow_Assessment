const Notification = require("../models/notificationModel");

// Create Notification
exports.createNotification = (req, res) => {

    Notification.createNotification(req.body, (err) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(201).json({
            success: true,
            message: "Notification Created Successfully"
        });

    });

};

// Get Notifications
exports.getNotifications = (req, res) => {

    Notification.getNotifications((err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

};

// Mark Notification as Read
exports.markAsRead = (req, res) => {

    Notification.markAsRead(req.params.id, (err) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            success: true,
            message: "Notification Marked as Read"
        });

    });

};

// Delete Notification
exports.deleteNotification = (req, res) => {

    Notification.deleteNotification(req.params.id, (err) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            success: true,
            message: "Notification Deleted Successfully"
        });

    });

};