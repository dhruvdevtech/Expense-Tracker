const mongoose = require("mongoose")

const transactionSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    title: {
        type: String,
        requierd: true,
    },

    description: {
        type: String,
        default: ""
    },

    amount: {
        type: Number,
        required: true,
    },

    type: {
        type: String,
        enum: ["income","expense"],
        required: true
    },

    category: {
        type: String,
        required: function () { return this.type === "expense" },
        default: function () {
            return this.type === 'income' ? 'General income' : undefined
        }
    },

    transactionDate: {
        type: Date,
        default: Date.now
    },
},
{
    timestamps: true
})

const transactionModel = mongoose.model("Transaction", transactionSchema)

module.exports = transactionModel