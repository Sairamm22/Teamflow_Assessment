const Comment = require("../models/commentModel");
const Activity = require("../models/activityModel");

// ============================
// Add Comment
// ============================

exports.addComment = (req, res) => {

    const data = req.body;

    Comment.addComment(data, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Failed to add comment",
                error: err
            });
        }

        // Save activity log
        const activityData = {
            user_id: data.user_id,
            activity: "Added a comment to Task ID " + data.task_id,
            module: "Comments"
        };

        Activity.addActivity(activityData, (activityErr) => {

            if (activityErr) {
                console.log("Activity Log Error:", activityErr);
            }

            res.status(201).json({
                success: true,
                message: "Comment Added Successfully"
            });

        });

    });

};

// ============================
// Get Comments By Task
// ============================

exports.getComments = (req, res) => {

    const taskId = req.params.taskId;

    Comment.getCommentsByTask(taskId, (err, result) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to fetch comments",
                error: err
            });

        }

        res.status(200).json({
            success: true,
            totalComments: result.length,
            comments: result
        });

    });

};

// ============================
// Delete Comment
// ============================

exports.deleteComment = (req, res) => {

    const id = req.params.id;

    Comment.deleteComment(id, (err, result) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to delete comment",
                error: err
            });

        }

        res.status(200).json({
            success: true,
            message: "Comment Deleted Successfully"
        });

    });

};