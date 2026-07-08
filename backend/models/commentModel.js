const db = require("../config/db");

const Comment = {

    // Add a new comment
    addComment(data, callback) {

        const sql = `
            INSERT INTO comments (task_id, user_id, comment)
            VALUES (?, ?, ?)
        `;

        db.query(
            sql,
            [
                data.task_id,
                data.user_id,
                data.comment
            ],
            callback
        );
    },

    // Get all comments for a task
    getCommentsByTask(taskId, callback) {

        const sql = `
            SELECT
                c.id,
                c.task_id,
                c.user_id,
                u.name,
                u.email,
                c.comment,
                c.created_at
            FROM comments c
            JOIN users u
                ON c.user_id = u.id
            WHERE c.task_id = ?
            ORDER BY c.created_at DESC
        `;

        db.query(
            sql,
            [taskId],
            callback
        );
    },

    // Delete a comment
    deleteComment(id, callback) {

        const sql = `
            DELETE FROM comments
            WHERE id = ?
        `;

        db.query(
            sql,
            [id],
            callback
        );
    }

};

module.exports = Comment;