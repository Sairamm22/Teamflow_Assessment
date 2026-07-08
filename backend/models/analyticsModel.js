const db = require("../config/db");

const Analytics = {

    // Dashboard Summary
    getDashboardSummary(callback) {

        const sql = `
            SELECT
                (SELECT COUNT(*) FROM users) AS totalUsers,

                (SELECT COUNT(*) FROM projects) AS totalProjects,

                (SELECT COUNT(*) FROM tasks) AS totalTasks,

                (SELECT COUNT(*) FROM project_members) AS totalMembers,

                (SELECT COUNT(*) FROM tasks WHERE status = 'Completed') AS completedTasks,

                (SELECT COUNT(*) FROM tasks WHERE status = 'Todo') AS pendingTasks,

                (SELECT COUNT(*) FROM tasks WHERE status = 'In Progress') AS inProgressTasks,

                (SELECT COUNT(*) FROM projects WHERE status = 'Completed') AS completedProjects,

                (SELECT COUNT(*) FROM projects WHERE status = 'Pending') AS pendingProjects,

                (SELECT COUNT(*) FROM projects WHERE status = 'In Progress') AS inProgressProjects
        `;

        db.query(sql, callback);

    },

    // Task Status
    getTaskStatus(callback) {

        const sql = `
            SELECT
                status,
                COUNT(*) AS total
            FROM tasks
            GROUP BY status
        `;

        db.query(sql, callback);

    },

    // Task Priority
    getTaskPriority(callback) {

        const sql = `
            SELECT
                priority,
                COUNT(*) AS total
            FROM tasks
            GROUP BY priority
        `;

        db.query(sql, callback);

    },

    // Project Progress
    getProjectProgress(callback) {

        const sql = `
            SELECT
                p.id,
                p.project_name,

                COUNT(t.id) AS totalTasks,

                SUM(
                    CASE
                        WHEN t.status = 'Completed' THEN 1
                        ELSE 0
                    END
                ) AS completedTasks

            FROM projects p

            LEFT JOIN tasks t
                ON p.id = t.project_id

            GROUP BY p.id, p.project_name

            ORDER BY p.id DESC
        `;

        db.query(sql, callback);

    },

    // Recent Activities
    getRecentActivities(callback) {

        const sql = `
            SELECT
                id,
                activity,
                created_at
            FROM activity_logs
            ORDER BY created_at DESC
            LIMIT 10
        `;

        db.query(sql, callback);

    }

};

module.exports = Analytics;