const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

async function verifyUser (req, res, next) {
    try {
        const token = req.cookies.userToken
    
        if (!token) {
            return res.status(401).json({
                message: "Access denied. No tokens available"
            })
        }

        const decoded = await jwt.verify(token, process.env.JWT_SECRET)

        const isUserExist = await userModel.findById(decoded.userId)

        if (!isUserExist) {
            return res.status(401).json({
                message: "Unauthorized access"
            })
        }

        req.user = decoded
    
        next()
    }

    catch(e) {
        console.log(e);
    }
}

module.exports = verifyUser