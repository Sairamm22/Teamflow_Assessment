const db = require("../config/db");

const Notification = {

    // Create Notification
    createNotification(data, callback) {

        const sql = `
            INSERT INTO notifications
            (user_id, title, message)
            VALUES (?, ?, ?)
        `;

        db.query(
            sql,
            [
                data.user_id,
                data.title,
                data.message
            ],
            callback
        );
    },

    // Get All Notifications
    getNotifications(callback) {

        const sql = `
            SELECT *
            FROM notifications
            ORDER BY created_at DESC
        `;

        db.query(sql, callback);
    },

    // Mark Notification as Read
    markAsRead(id, callback) {

        const sql = `
            UPDATE notifications
            SET is_read = TRUE
            WHERE id = ?
        `;

        db.query(sql, [id], callback);
    },

    // Delete Notification
    deleteNotification(id, callback) {

        const sql = `
            DELETE FROM notifications
            WHERE id = ?
        `;

        db.query(sql, [id], callback);
    }

};

module.exports = Notification;