const ProjectMember = require("../models/projectMemberModel");

// Add Member
exports.addMember = (req, res) => {

    ProjectMember.addMember(req.body, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(201).json({
            success: true,
            message: "Member Added Successfully"
        });

    });

};

// Get All Members
exports.getAllMembers = (req, res) => {

    ProjectMember.getAllMembers((err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(200).json(result);

    });

};

// Get Members By Project
exports.getMembers = (req, res) => {

    ProjectMember.getMembers(req.params.projectId, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(200).json(result);

    });

};

// Remove Member
exports.removeMember = (req, res) => {

    ProjectMember.removeMember(req.params.id, (err) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(200).json({
            success: true,
            message: "Member Removed Successfully"
        });

    });

};