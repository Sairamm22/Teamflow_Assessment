const db = require("../config/db");

const Activity = {

    // Add a new activity
    addActivity(data, callback) {

        const sql = `
            INSERT INTO activity_logs (user_id, activity, module)
            VALUES (?, ?, ?)
        `;

        db.query(
            sql,
            [
                data.user_id,
                data.activity,
                data.module
            ],
            callback
        );
    },

    // Get all activity logs
    getActivities(callback) {

        const sql = `
            SELECT
                a.id,
                a.user_id,
                u.name,
                u.email,
                a.activity,
                a.module,
                a.created_at
            FROM activity_logs a
            JOIN users u
                ON a.user_id = u.id
            ORDER BY a.created_at DESC
        `;

        db.query(sql, callback);
    },

    // Get activity by user
    getActivitiesByUser(userId, callback) {

        const sql = `
            SELECT
                a.id,
                a.activity,
                a.module,
                a.created_at
            FROM activity_logs a
            WHERE a.user_id = ?
            ORDER BY a.created_at DESC
        `;

        db.query(sql, [userId], callback);
    },

    // Delete activity log
    deleteActivity(id, callback) {

        const sql = `
            DELETE FROM activity_logs
            WHERE id = ?
        `;

        db.query(sql, [id], callback);
    }

};

module.exports = Activity;