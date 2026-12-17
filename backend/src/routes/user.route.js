const express = require("express")
const userController = require("../controllers/user.controller")
const verifyUser = require("../middlerwares/auth.middleware")

const router = express.Router()

router.post("/register", userController.registerUser)
router.post("/login", userController.loginUser)
router.post("/logout", userController.logoutUser)
router.get("/me", verifyUser, userController.me)

module.exports = router