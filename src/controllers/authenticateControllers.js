const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env');
const UserModel = require('../model/user.model');
const { compareHash } = require('../utils/hashProvider.js');

const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await UserModel.findOne({ email }).lean();

        const loginErrorMessage = {
            error: "@authenticate/login",
            message: "Invalid email or password"
        };

        if (!user) {
            return res.status(401).json(loginErrorMessage);
        }

        const isValidPassword = await compareHash(password, user.password);

        if (!isValidPassword) {
            return res.status(401).json(loginErrorMessage);
        }

        const token = jwt.sign({}, JWT_SECRET, { 
            subject: String(user._id), 
            expiresIn: "1h" 
        });

        delete user.password;

        return res.json({ user, token });

    } catch (err) {
        return res.status(500).json({ 
            error: "@authenticate/login", 
            message: "Internal server error" 
        });
    }
}

module.exports = { login };