const express = require("express");
const router = express.Router();

const projectController = require("../controller/projectController");
router.get("/dashboard", projectController.getDashboardAnalytics);
router.post("/", projectController.createProject);

router.get("/", projectController.getProjects);

router.get("/:id", projectController.getProject);

router.put("/:id", projectController.updateProject);

router.delete("/:id", projectController.deleteProject);
router.get("/search", projectController.searchProjects);
module.exports = router;