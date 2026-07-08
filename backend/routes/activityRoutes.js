const express = require("express");

const router = express.Router();

const activityController = require("../controller/activityController");

// Get All Activities
router.get("/", activityController.getActivities);

// Get Activities By User ID
router.get("/user/:userId", activityController.getActivitiesByUser);

// Delete Activity
router.delete("/:id", activityController.deleteActivity);

module.exports = router;