const jwt = require("jsonwebtoken")

const { JWT_SECRET } = require("../config/env");

const verifyAuthentication = (req, res, next) => {
    const { authorization } = req.headers;

    if (!authorization) {
        return res.status(401).json({
            error: 'authenticate/missing-token',
            message: 'Token not send'

        })
    }

    const [ prefix, token] = authorization.split(" ");

    const invalidTokenMessage = {
        error: 'authenticate/invalid-token',
        message: 'token provied is Invalid  '
    }

    if (prefix != "Bearer") {
        return res.status(401).json(invalidTokenMessage);
    }  

    if (!token) { 
        return res.status(401).json(invalidTokenMessage)   
    }

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) { 
            return res.status(401).json(invalidTokenMessage);
        }

        req.user = decoded;
        return next();
    });

}

module.exports = {
    verifyAuthentication
} 