const express = require("express");
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    return res.json("From Backend Side");
});

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "bookstore"
});

// Get all users
app.get('/users', (req, res) => {
    const sql = "SELECT * FROM users";
    db.query(sql, (err, data) => {
        if (err) return res.json(err);
        return res.json(data);
    });
});

// Signup (Register User)
app.post('/users', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: "All fields are required" });
    }

    const sql = "INSERT INTO users (email, password) VALUES (?)";
    const values = [email, password];

    db.query(sql, [values], (err, data) => {
        if (err) {
            console.error("Error inserting user:", err);
            return res.status(500).json({ error: "Database error " + err });
        }
        return res.json({ message: "User added successfully", userId: data.insertId });
    });
});

// 🔑 Login API
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required" });
    }

    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
    db.query(sql, [email, password], (err, results) => {
        if (err) {
            console.error("Error during login:", err);
            return res.status(500).json({ error: "Database error " + err });
        }

        if (results.length > 0) {
            return res.json({ message: "Login successful", user: results[0] });
        } else {
            return res.status(401).json({ error: "Invalid email or password" });
        }
    });
});

app.listen(8081, () => {
    console.log("Server running on port 8081");
});
