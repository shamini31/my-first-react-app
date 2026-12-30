const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Backend Server Running Successfully!');
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
const db = require('./db');
const bcrypt = require('bcryptjs');

app.post('/register', async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: 'All fields are required'
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            message: 'Password must be at least 8 characters'
        });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        db.query(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            [name, email, hashedPassword],
            (err) => {
                if (err) {
                    return res.status(400).json({
                        message: 'Registration failed. Email may already exist.'
                    });
                }

                res.status(201).json({
                    message: 'Registration successful!'
                });
            }
        );
    } catch (error) {
        res.status(500).json({
            message: 'Server error'
        });
    }
});