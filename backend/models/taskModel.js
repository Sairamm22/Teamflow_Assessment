const db = require("../config/db");

const Task = {

    createTask(data, callback) {

        const sql = `
        INSERT INTO tasks
        (project_id,title,description,assignee,priority,status,due_date,created_by)
        VALUES(?,?,?,?,?,?,?,?)
        `;

        db.query(sql, [

            data.project_id,
            data.title,
            data.description,
            data.assignee,
            data.priority,
            data.status,
            data.due_date,
            data.created_by

        ], callback);

    },

    getAllTasks(callback){

        db.query("SELECT * FROM tasks",callback);

    },

    getTaskById(id,callback){

        db.query(
            "SELECT * FROM tasks WHERE id=?",
            [id],
            callback
        );

    },

    updateTask(id,data,callback){

        const sql=`
        UPDATE tasks
        SET
        title=?,
        description=?,
        assignee=?,
        priority=?,
        status=?,
        due_date=?
        WHERE id=?
        `;

        db.query(sql,[

            data.title,
            data.description,
            data.assignee,
            data.priority,
            data.status,
            data.due_date,
            id

        ],callback);

    },

    deleteTask(id,callback){

        db.query(

            "DELETE FROM tasks WHERE id=?",

            [id],

            callback

        );

    }

};

module.exports = Task;