const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Please provide a title for this income"],
            trim: true,
            minLength: [3, "Title must be at least 3 characters."],
            maxLength: [100, "Title is too large"],
        },
        amount: {
            type: Number,
            required: [true, "Please provide an amount for this income"],
            min: [0, "Amount can't be negative"],
        },
        type: {
            type: String,
            default: "income",

        },

        date: {
            type: Date,
            required: [true, "Please provide a date for this income"],
            default: Date.now,
        },
        category: {
            type: String,
            required: [true, "Please provide a category for this income"],
            trim: true,
        },
        description: {
            type: String,
            required: [true, "Please provide a description for this income"],
            trim: true,
            minLength: [3, "Description must be at least 3 characters."],
            maxLength: [500, "Description is too large"],
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            
        },
    },
    { timestamps: true }
)

module.exports = mongoose.model("Expense", expenseSchema);