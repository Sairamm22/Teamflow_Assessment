const Project = require("../models/projectModel");
const db = require("../config/db");

// ==========================
// Create Project
// ==========================
exports.createProject = (req, res) => {
    Project.createProject(req.body, (err) => {
        if (err) return res.status(500).json(err);

        res.status(201).json({
            message: "Project Created Successfully"
        });
    });
};

// ==========================
// Get All Projects
// ==========================
exports.getProjects = (req, res) => {
    Project.getAllProjects((err, result) => {
        if (err) return res.status(500).json(err);

        res.json(result);
    });
};

// ==========================
// Get Single Project
// ==========================
exports.getProject = (req, res) => {
    Project.getProjectById(req.params.id, (err, result) => {
        if (err) return res.status(500).json(err);

        res.json(result);
    });
};

// ==========================
// Update Project
// ==========================
exports.updateProject = (req, res) => {
    Project.updateProject(req.params.id, req.body, (err) => {
        if (err) return res.status(500).json(err);

        res.json({
            message: "Project Updated Successfully"
        });
    });
};

// ==========================
// Delete Project
// ==========================
exports.deleteProject = (req, res) => {
    Project.deleteProject(req.params.id, (err) => {
        if (err) return res.status(500).json(err);

        res.json({
            message: "Project Deleted Successfully"
        });
    });
};

// ==========================
// Search Projects
// ==========================
exports.searchProjects = (req, res) => {

    const { search = "", status = "" } = req.query;

    let sql = `
        SELECT *
        FROM projects
        WHERE project_name LIKE ?
    `;

    const params = [`%${search}%`];

    if (status) {
        sql += " AND status = ?";
        params.push(status);
    }

    db.query(sql, params, (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);

    });
};

// ==========================
// Dashboard Analytics
// ==========================
exports.getDashboardAnalytics = (req, res) => {

    const sql = `
        SELECT
            COUNT(*) AS totalProjects,
            SUM(CASE WHEN status='Completed' THEN 1 ELSE 0 END) AS completedProjects,
            SUM(CASE WHEN status='Pending' THEN 1 ELSE 0 END) AS pendingProjects,
            SUM(CASE WHEN status='In Progress' THEN 1 ELSE 0 END) AS inProgressProjects
        FROM projects
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result[0]);

    });

};