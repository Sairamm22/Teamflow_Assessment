const express = require("express");
const router = express.Router();

const controller = require("../controller/projectMemberController");

// Get all members
router.get("/", controller.getAllMembers);

// Get members of a particular project
router.get("/:projectId", controller.getMembers);

// Add member
router.post("/", controller.addMember);

// Remove member
router.delete("/:id", controller.removeMember);

module.exports = router;