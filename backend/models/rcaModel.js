const db = require("../config/db");

const RCA = {

    createRCA(data, callback){

        const sql = `
        INSERT INTO rca
        (task_id,problem_statement,root_cause,five_whys,
        corrective_action,preventive_action,created_by)

        VALUES(?,?,?,?,?,?,?)
        `;

        db.query(sql,[

            data.task_id,
            data.problem_statement,
            data.root_cause,
            data.five_whys,
            data.corrective_action,
            data.preventive_action,
            data.created_by

        ],callback);

    },

    getAll(callback){

        db.query(

            "SELECT * FROM rca",

            callback

        );

    },

    getByTask(taskId,callback){

        db.query(

            "SELECT * FROM rca WHERE task_id=?",

            [taskId],

            callback

        );

    },

    update(id,data,callback){

        const sql=`

        UPDATE rca

        SET

        problem_statement=?,

        root_cause=?,

        five_whys=?,

        corrective_action=?,

        preventive_action=?

        WHERE id=?

        `;

        db.query(sql,[

            data.problem_statement,
            data.root_cause,
            data.five_whys,
            data.corrective_action,
            data.preventive_action,
            id

        ],callback);

    },

    delete(id,callback){

        db.query(

            "DELETE FROM rca WHERE id=?",

            [id],

            callback

        );

    }

};

module.exports=RCA;