import express from "express";

import {
    addTransaction,
    getAllTransactions,
    updateTransaction,
    deleteTransaction,
    getDashboard
} from "../controllers/transactionController.js";

const router = express.Router();

// Add Transaction
router.post("/transactions", addTransaction);

// Get All Transactions
router.get("/transactions", getAllTransactions);

//Update Transaction
router.put("/transactions/:id", updateTransaction);

// Delete Transaction
router.delete("/transactions/:id", deleteTransaction);

// Get Dashboard Data
router.get("/dashboard", getDashboard);

export default router;