const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");
const User = require("../models/authModel");

// Register
exports.register = async (req, res) => {
    const { name, email, password, role } = req.body;

    try {
        const hashPassword = await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO users(name,email,password,role)
            VALUES(?,?,?,?)
        `;

        db.query(sql, [name, email, hashPassword, role], (err) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.status(201).json({
                success: true,
                message: "User Registered Successfully"
            });
        });

    } catch (err) {
        res.status(500).json(err);
    }
};

// Login
exports.login = (req, res) => {

    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email=?";

    db.query(sql, [email], async (err, result) => {

        if (err)
            return res.status(500).json(err);

        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User Not Found"
            });
        }

        const user = result[0];

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(400).json({
                success: false,
                message: "Wrong Password"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.status(200).json({
            success: true,
            message: "Login Successful",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    });

};

// Get Users
exports.getUsers = (req, res) => {

    User.getAllUsers((err, results) => {

        if (err)
            return res.status(500).json(err);

        res.json(results);

    });

};

// Get Profile
exports.getProfile = (req, res) => {

    const sql = `
        SELECT id,name,email,role
        FROM users
        WHERE id=?
    `;

    db.query(sql, [req.params.id], (err, result) => {

        if (err)
            return res.status(500).json(err);

        if (result.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(result[0]);

    });

};

// Update Profile
exports.updateProfile = (req, res) => {

    const { name, email } = req.body;

    const sql = `
        UPDATE users
        SET name=?, email=?
        WHERE id=?
    `;

    db.query(sql, [name, email, req.params.id], (err) => {

        if (err)
            return res.status(500).json(err);

        res.json({
            success: true,
            message: "Profile Updated Successfully"
        });

    });

};