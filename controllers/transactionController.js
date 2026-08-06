import Transaction from "../models/Transaction.js";

const addTransaction = async (req, res) => {
    try {
        const { title, amount, type, category } = req.body;

        if (!title || !amount || !type || !category) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const transaction = await Transaction.create({
            title,
            amount,
            type,
            category
        });

        res.status(201).json({
            success: true,
            message: "Transaction Added Successfully",
            data: transaction
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// Get All Transactions
const getAllTransactions = async (req, res) => {
    try {

        const transactions = await Transaction.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: transactions.length,
            data: transactions
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};
// Update Transaction
const updateTransaction = async (req, res) => {
    try {

        const { id } = req.params;

        const updatedTransaction = await Transaction.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTransaction) {
            return res.status(404).json({
                success: false,
                message: "Transaction not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Transaction Updated Successfully",
            data: updatedTransaction
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};
// Delete Transaction
const deleteTransaction = async (req, res) => {
    try {

        const { id } = req.params;

        const transaction = await Transaction.findById(id);

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: "Transaction not found"
            });
        }

        await transaction.deleteOne();

        res.status(200).json({
            success: true,
            message: "Transaction Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// Dashboard
const getDashboard = async (req, res) => {
    try {

        const transactions = await Transaction.find();

        let totalIncome = 0;
        let totalExpense = 0;

        transactions.forEach((transaction) => {

            if (transaction.type === "income") {
                totalIncome += transaction.amount;
            } else {
                totalExpense += transaction.amount;
            }

        });

        const balance = totalIncome - totalExpense;

        res.status(200).json({
            success: true,
            dashboard: {
                totalIncome,
                totalExpense,
                balance,
                totalTransactions: transactions.length
            }
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};
export { addTransaction,getAllTransactions,updateTransaction,deleteTransaction,getDashboard };