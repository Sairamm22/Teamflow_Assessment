const Activity = require("../models/activityModel");

// ==============================
// Get All Activity Logs
// ==============================

exports.getActivities = (req, res) => {

    Activity.getActivities((err, result) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to fetch activity logs",
                error: err
            });

        }

        res.status(200).json({
            success: true,
            totalActivities: result.length,
            activities: result
        });

    });

};

// ==============================
// Get Activity By User ID
// ==============================

exports.getActivitiesByUser = (req, res) => {

    const userId = req.params.userId;

    Activity.getActivitiesByUser(userId, (err, result) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to fetch user activities",
                error: err
            });

        }

        res.status(200).json({
            success: true,
            totalActivities: result.length,
            activities: result
        });

    });

};

// ==============================
// Delete Activity Log
// ==============================

exports.deleteActivity = (req, res) => {

    const id = req.params.id;

    Activity.deleteActivity(id, (err, result) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to delete activity",
                error: err
            });

        }

        res.status(200).json({
            success: true,
            message: "Activity Deleted Successfully"
        });

    });

};