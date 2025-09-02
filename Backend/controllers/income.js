const IncomeSchema = require("../models/incomeModel");



exports.addIncome = async (req, res) => {
    try {
        const { title, amount, category, description, date, user } = req.body;

        if (!title || !amount || !category || !description || !date) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const income = new IncomeSchema({
            title,
            amount,
            category,
            description,
            date,
            user,
        });

        await income.save();
        res.status(200).json({ message: "Income added successfully", income });
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
}





exports.getIncomes = async (req, res) => {
    try {
        
        const incomes = await IncomeSchema.find({});
        res.status(200).json(incomes);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
}




exports.deleteIncome = async (req, res) => {
    try {
        const { incomeId } = req.params;
        await IncomeSchema.findByIdAndDelete(incomeId);
        res.status(200).json({ message: "Income deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
}