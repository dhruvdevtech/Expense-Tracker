const jwt = require("jsonwebtoken")
const userModel = require("../models/user.model")
const bcrypt = require("bcryptjs");

async function me (req, res) {
    const user = req.user;
    const findUser = await userModel.findById(user.userId)
    .select("-_id -password -updatedAt -__v")
    res.status(200).json({
        message: "User verified successfully",
        user: findUser
    })
}

async function registerUser (req, res) {
    const { username, email, password } = req.body
    const isUserAlreadyExists = await userModel.findOne({
        $or:[{ username }, { email }]
    })
    if (isUserAlreadyExists) {
        return res.status(409).json({
            message: "User already exists, try login instead"
        })
    }
    const hash = await bcrypt.hash(password, 10)
    const user = await userModel.create({
        username: username,
        email: email,
        password: hash
    })
    const token = await jwt.sign({
        userId: user._id
    }, process.env.JWT_SECRET)
    res.cookie("userToken", token)
    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt
        }
    })
}

async function loginUser (req, res) {
    const { username, email, password } = req.body;
    try {
        const user = await userModel.findOne({
            $or:[ { username }, { email } ]
        })
        if (!user) {
            return res.status(401).json({
                message: "Invalid credentials"
            })
        }
        const isPasswordValid = await bcrypt.compare(password, user.password)
        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid credentials"
            })
        }
        const token = jwt.sign({
            userId: user._id
        }, process.env.JWT_SECRET)
        res.cookie("userToken", token) // when browser closed, cookie is removed
        //res.cookie("userToken", token, {maxAge: 1000*60}) // 60 seconds cookie time, even after broswer closed - cookie remains
        res.status(200).json({
            message: "User logged in successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
            }
        })
    }
    catch (e) {
        res.status(400).json({
            message: "Error logging in", error: e
        })
    }
}


async function logoutUser (req, res) {
    res.clearCookie("userToken")
    res.status(200).json({
        message: "Loggout successfully"
    })
}

module.exports = { me, registerUser, loginUser, logoutUser }