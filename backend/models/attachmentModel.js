const db = require("../config/db");

const Attachment = {

    uploadFile(data, callback) {

        const sql = `
        INSERT INTO attachments
        (task_id,user_id,file_name,file_path)
        VALUES(?,?,?,?)
        `;

        db.query(sql, [

            data.task_id,
            data.user_id,
            data.file_name,
            data.file_path

        ], callback);

    },

    getFiles(taskId, callback) {

        const sql = `
        SELECT *
        FROM attachments
        WHERE task_id=?
        ORDER BY uploaded_at DESC
        `;

        db.query(sql, [taskId], callback);

    },

    deleteFile(id, callback) {

        db.query(

            "DELETE FROM attachments WHERE id=?",

            [id],

            callback

        );

    }

};

module.exports = Attachment;