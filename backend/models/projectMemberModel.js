const db = require("../config/db");

const ProjectMember = {

    // Add Member
    addMember(data, callback) {

        const sql = `
            INSERT INTO project_members
            (project_id, user_id, role)
            VALUES (?, ?, ?)
        `;

        db.query(sql, [
            data.project_id,
            data.user_id,
            data.role
        ], callback);

    },

    // Get All Members
    getAllMembers(callback) {

        const sql = `
            SELECT
                pm.id,
                p.project_name,
                u.name AS user_name,
                pm.role
            FROM project_members pm
            INNER JOIN projects p
                ON pm.project_id = p.id
            INNER JOIN users u
                ON pm.user_id = u.id
            ORDER BY pm.id DESC
        `;

        db.query(sql, callback);

    },

    // Get Members By Project
    getMembers(projectId, callback) {

        const sql = `
            SELECT
                pm.id,
                p.project_name,
                u.name AS user_name,
                u.email,
                pm.role
            FROM project_members pm
            INNER JOIN users u
                ON pm.user_id = u.id
            INNER JOIN projects p
                ON pm.project_id = p.id
            WHERE pm.project_id = ?
        `;

        db.query(sql, [projectId], callback);

    },

    // Remove Member
    removeMember(id, callback) {

        db.query(
            "DELETE FROM project_members WHERE id=?",
            [id],
            callback
        );

    }

};

module.exports = ProjectMember;