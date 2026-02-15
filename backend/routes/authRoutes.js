const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

router.post('/register', async (req, res) => {
    try {
        console.log("Register body:", req.body);

        if (!req.body.email || !req.body.password) {
            return res.status(400).json("Email and Password required");
        }

        const hashed = await bcrypt.hash(req.body.password, 10);

        const user = await User.create({
            name: req.body.name,
            email: req.body.email,
            password: hashed
        });

        res.json(user);

    } catch (err) {
        console.log("Register Error:", err);
        res.status(500).json(err.message);
    }
});

router.post('/login', async (req, res) => {
    try {
        const user = await User.findOne({ email: req.body.email });
        if (!user) return res.status(400).json("User not found");

        const valid = await bcrypt.compare(req.body.password, user.password);
        if (!valid) return res.status(400).json("Invalid password");

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

        res.json({ token, user });

    } catch (err) {
        console.log("Login Error:", err);
        res.status(500).json(err.message);
    }
});

module.exports = router;
