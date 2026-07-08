const db = require("../config/db");

const Project = {

    createProject: (data, callback) => {

        const sql = `
        INSERT INTO projects
        (project_name,description,start_date,end_date,status,priority,created_by)
        VALUES (?,?,?,?,?,?,?)
        `;

        db.query(sql, [
            data.project_name,
            data.description,
            data.start_date,
            data.end_date,
            data.status,
            data.priority,
            data.created_by
        ], callback);

    },

    getAllProjects: (callback) => {

        db.query("SELECT * FROM projects", callback);

    },

    getProjectById: (id, callback) => {

        db.query(
            "SELECT * FROM projects WHERE id=?",
            [id],
            callback
        );

    },

    updateProject: (id, data, callback) => {

        const sql = `
        UPDATE projects
        SET
        project_name=?,
        description=?,
        start_date=?,
        end_date=?,
        status=?,
        priority=?
        WHERE id=?
        `;

        db.query(sql, [
            data.project_name,
            data.description,
            data.start_date,
            data.end_date,
            data.status,
            data.priority,
            id
        ], callback);

    },

    deleteProject: (id, callback) => {

        db.query(
            "DELETE FROM projects WHERE id=?",
            [id],
            callback
        );

    }

};

module.exports = Project;