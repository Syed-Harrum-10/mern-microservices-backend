const jwt = require("jsonwebtoken");
const Model = require("./routes");
const bcrypt = require('bcrypt');
const { io } = require("./socket");

const REGISTER = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;
        if (!username || !email || !password || !role) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const hashPassword = await bcrypt.hash(password, 10);
        const createUser = await Model.create({
            username,
            password: hashPassword,
            email,
            role
        });

        const payload = {
            username: createUser.username,
            email: createUser.email
        };
        const token = jwt.sign(payload, process.env.TOKEN, { expiresIn: "1h" });

        res.status(201).cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production"
        }).json({
            message: "User registered successfully.",
            User: {
                username: createUser.username,
                email: createUser.email
            }
        });

        if (role === "admin") {
            io.emit("New user registered", {
                id: createUser._id,
                username: createUser.username,
                role: createUser.role,
                email: createUser.email
            });
        }

    } catch (err) {
        res.status(500).json({ message: "Internal server error" });
    }
};

const LOGIN = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const loginUser = await Model.findOne({ email });
        if (!loginUser) {
            return res.status(404).json({ message: "No user found" });
        }

        const verifyPassword = await bcrypt.compare(password, loginUser.password);
        if (!verifyPassword) {
            return res.status(403).json({ message: "Email or password is wrong" });
        }

        const payload = {
            username: loginUser.username,
            email: loginUser.email
        };
        const token = jwt.sign(payload, process.env.TOKEN, { expiresIn: "1h" });

        res.status(201).cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production"
        }).json({
            message: "User login successfully.",
            User: {
                username: loginUser.username,
                email: loginUser.email
            }
        });

    } catch (err) {
        res.status(500).json({ message: "Internal server error" });
    }
};

const LOGOUT = async (req, res) => {
    try {
        res.clearCookie('token');
        res.status(200).json({ message: "Logout successfully." });
    } catch (err) {
        res.status(500).json({ message: "Internal server error" });
    }
};

module.exports = {
    REGISTER,
    LOGIN,
    LOGOUT
};
