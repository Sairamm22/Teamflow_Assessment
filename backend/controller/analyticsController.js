const Analytics = require("../models/analyticsModel");

// Dashboard Summary
exports.dashboardSummary = (req, res) => {

    Analytics.getDashboardSummary((err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                error: err.message
            });
        }

        res.status(200).json(results[0]);

    });

};

// Task Status
exports.taskStatus = (req, res) => {

    Analytics.getTaskStatus((err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                error: err.message
            });
        }

        res.status(200).json(results);

    });

};

// Task Priority
exports.taskPriority = (req, res) => {

    Analytics.getTaskPriority((err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                error: err.message
            });
        }

        res.status(200).json(results);

    });

};

// Project Progress
exports.projectProgress = (req, res) => {

    Analytics.getProjectProgress((err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                error: err.message
            });
        }

        res.status(200).json(results);

    });

};

// Recent Activities
exports.recentActivities = (req, res) => {

    Analytics.getRecentActivities((err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                error: err.message
            });
        }

        res.status(200).json(results);

    });

};