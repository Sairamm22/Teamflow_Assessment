const Attachment = require("../models/attachmentModel");

exports.uploadFile = (req, res) => {

    if (!req.file) {

        return res.status(400).json({

            message: "No File Uploaded"

        });

    }

    const data = {

        task_id: req.body.task_id,
        user_id: req.body.user_id,
        file_name: req.file.filename,
        file_path: req.file.path

    };

    Attachment.uploadFile(data, (err) => {

        if (err) {

            return res.status(500).json(err);

        }

        res.json({

            message: "File Uploaded Successfully"

        });

    });

};

exports.getFiles = (req, res) => {

    Attachment.getFiles(req.params.taskId, (err, result) => {

        if (err) {

            return res.status(500).json(err);

        }

        res.json(result);

    });

};

exports.deleteFile = (req, res) => {

    Attachment.deleteFile(req.params.id, (err) => {

        if (err) {

            return res.status(500).json(err);

        }

        res.json({

            message: "File Deleted Successfully"

        });

    });

};