const express = require("express")
const verifyUser = require("../middlerwares/auth.middleware")
const transactionController = require("../controllers/transaction.controller")

const router = express.Router()

// POST methods
router.post("/addNew", verifyUser, transactionController.addTransaction)

// GET methods
router.get("/getAll", verifyUser, transactionController.getAllTransaction)

router.get("/getRecentTransactions", verifyUser, transactionController.getRecentTransactions)

router.get("/getTotals", verifyUser, transactionController.getTotals)

router.get("/getMonthlyBalance", verifyUser, transactionController.getMonthlyBalance)

router.get("/getCategoryWiseTransactions", verifyUser, transactionController.getCategoryWiseTransactions)

// DELETE methods
router.delete("/deleteById/:id", verifyUser, transactionController.deleteById)

// PATCH methods
router.patch("/updateById/:id", verifyUser, transactionController.updateById)


module.exports = router