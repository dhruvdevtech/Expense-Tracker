const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const dns = require("dns");
dns.setServers(["8.8.8.8"]);

const userRouter = require("./routes/user.route")
const transactionRouter = require("./routes/transaction.route")

const app = express()
app.use(express.json())
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
}))
app.use(cookieParser())

app.use("/user", userRouter)
app.use("/transaction", transactionRouter)

module.exports = app