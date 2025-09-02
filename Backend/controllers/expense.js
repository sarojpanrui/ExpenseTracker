const ExpenseSchema = require("../models/expenseModel");

exports.addExpense = async (req, res) => {
    try {
        const { title, amount, category, description, date, user } = req.body;

        if (!title || !amount || !category || !description || !date) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const expense = new ExpenseSchema({
            title,
            amount,
            category,
            description,
            date,
            user,
        });

        await expense.save();
        res.status(200).json({ message: "Expense added successfully", expense }); // fixed here
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};






exports.getExpense = async (req, res) => {
    try {
        
        const incomes = await ExpenseSchema.find({});
        res.status(200).json(incomes);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
}




exports.deleteExpense = async (req, res) => {
    try {
        const { incomeId } = req.params;
        await ExpenseSchema.findByIdAndDelete(incomeId);
        res.status(200).json({ message: "Expense deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
}