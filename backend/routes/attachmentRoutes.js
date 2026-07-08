const express = require("express");

const router = express.Router();

const upload = require("../config/multer");

const attachmentController = require("../controller/attachmentController");

router.post(

    "/",

    upload.single("file"),

    attachmentController.uploadFile

);

router.get(

    "/:taskId",

    attachmentController.getFiles

);

router.delete(

    "/:id",

    attachmentController.deleteFile

);

module.exports = router;