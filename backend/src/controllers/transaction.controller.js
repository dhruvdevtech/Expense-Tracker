const { default: mongoose } = require("mongoose")
const transactionModel = require("../models/transaction.model")

async function addTransaction(req, res) {
    const user = req.user
    const { title, description, amount, type = "expense", category, transactionDate } = req.body

    const transaction = await transactionModel.create({
        user: user.userId,
        title: title,
        description: description,
        amount: amount,
        type: type,
        category: category,
        transactionDate: transactionDate
    })

    res.status(201).json({
        message: "Transaction added successfully",
        transaction: transaction
    })
}

async function getAllTransaction(req, res) {
    const user = req.user
    const transactions = await transactionModel.aggregate([
        {
            $match: { user: new mongoose.Types.ObjectId(user.userId) }
        },
        {
            $project: {
                user: 0,
                createdAt: 0,
                updatedAt: 0,
                __v: 0
            }
        },
        {
            $sort: { transactionDate: 1 }
        }
    ])
    res.status(200).json({
        message: "Data fetched successfully",
        transactions: transactions
    })
}

async function getRecentTransactions (req, res) {
    const user = req.user    
    const transactions = await transactionModel.aggregate([
        {
            $match: { user: new mongoose.Types.ObjectId(user.userId) }
        },
        {
            $sort: { transactionDate: -1 }
        },
        {
            $limit: 5
        },
        {
            $project: {
                _id:0,
                user:0,
                updatedAt:0,
                __v:0
            }
        }
    ])
    res.status(200).json({
        message: "Data fetched successfuly",
        transactions: transactions
    })
}

async function getTotals(req, res) {
    const user = req.user
    const data = await transactionModel.aggregate([
        {   $match: { user: new mongoose.Types.ObjectId(user.userId) }
        },
        {   $group: { _id: "$type", total: { $sum: "$amount" } }
        }
    ])
    let totalIncome = 0
    let totalExpense = 0
    data.forEach((item) => {
        if (item._id == "income") totalIncome = item.total
        if (item._id == "expense") totalExpense = item.total
    })
    const totalBalance = totalIncome - totalExpense
    res.status(200).json({
        message: "Data fetched successfully",
        data: {
            totalExpense: totalExpense,
            totalIncome: totalIncome,
            totalBalance: totalBalance
        }
    })
}

async function getMonthlyBalance(req, res) {
    const user = req.user
    const data = await transactionModel.aggregate([
        { $match: { user: new mongoose.Types.ObjectId(user.userId) } },
        {
            $group: {
                _id: { year: { $year: "$transactionDate" },month: { $month: "$transactionDate" } },
                income: { $sum: {$cond: [ { $eq: ["$type", "income"] }, "$amount", 0 ]} },
                expense: { $sum: {$cond: [ { $eq: ["$type", "expense"] }, "$amount", 0 ]} }
            }
        },
        {
            $project: { 
                _id: 0, 
                year: "$_id.year",
                month: "$_id.month",
                income: 1,
                expense: 1,
                savings: { $subtract: ["$income","$expense"] }
            }
        },
        { $sort: { year: 1, month: 1 } }
    ])
    res.status(200).json({
        message: "Data fetched successfully",
        data: data
    })
}

async function getCategoryWiseTransactions (req, res) {
    const user = req.user;
    try {
        const transactions = await transactionModel.aggregate([
            {   $match: { user: new mongoose.Types.ObjectId(user.userId) }},
            {
                $group: {
                    _id: { category: "$category", type: "$type" },
                    total: { $sum: "$amount" }
                },
            },
            {
                $project: {
                    _id: 0,
                    category: "$_id.category",
                    type: "$_id.type",
                    total: 1
                }
            },
            {
                $sort: { total : -1 }
            }
        ])
        res.status(200).json({
            message: "Data fetched successfully",
            transactions: transactions
        })
    }
    catch (e) {
        res.status(400).json({
            message: "Error fetching data"
        })
    }
}

async function deleteById(req, res) {
    const user = req.user;
    const id = req.params.id;
    try {

        const deletedTransaction = await transactionModel.findOneAndDelete(
            { _id: id, user: user.userId }
        )
        if (!deletedTransaction) {
            return res.status(404).json({
                message: "Transaction doesnt exist"
            })
        }
        res.status(200).json({
            message: "Transaction deleted successfully"
        })
    }
    catch (e) {
        res.status(400).json({
            message: "Error deleting record", error: e
        })
    }
}

async function updateById(req, res) {
    const user = req.user
    const id = req.params.id;
    const updates = req.body;
    try {
        const updatedTransaction = await transactionModel.findOneAndUpdate(
            { _id: id, user: user.userId },
            { $set: updates }
        )
        if (!updatedTransaction) {
            return res.status(404).json({
                message: "Transaction doesnt exist"
            })
        }
        res.status(200).json({
            message: "Transaction updated successfully",
            data: updatedTransaction // Old transaction data
        })
    }
    catch (e) {
        res.status(400).json({
            message: "Error updating data", error: e
        })
    }
}

module.exports = {
    addTransaction,
    getAllTransaction,
    getRecentTransactions,
    getTotals,
    getMonthlyBalance,
    getCategoryWiseTransactions,
    deleteById,
    updateById
}