const express = require("express");

const router = express.Router();

const commentController = require("../controller/commentController");

// Add Comment
router.post("/", commentController.addComment);

// Get Comments By Task ID
router.get("/:taskId", commentController.getComments);

// Delete Comment
router.delete("/:id", commentController.deleteComment);

module.exports = router;