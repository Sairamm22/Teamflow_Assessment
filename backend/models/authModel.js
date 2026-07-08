const db = require("../config/db");

// Register User
exports.register = (user, callback) => {

    const sql = `
        INSERT INTO users (name, email, password)
        VALUES (?, ?, ?)
    `;

    db.query(
        sql,
        [user.name, user.email, user.password],
        callback
    );
};

// Get User by Email (Login)
exports.getUserByEmail = (email, callback) => {

    const sql = `
        SELECT *
        FROM users
        WHERE email = ?
    `;

    db.query(sql, [email], callback);
};

// Get All Users
exports.getAllUsers = (callback) => {

    const sql = `
        SELECT
            id,
            name,
            email
        FROM users
        ORDER BY id DESC
    `;

    db.query(sql, callback);
};

// Get User By ID (Optional)
exports.getUserById = (id, callback) => {

    const sql = `
        SELECT
            id,
            name,
            email
        FROM users
        WHERE id = ?
    `;

    db.query(sql, [id], callback);
};