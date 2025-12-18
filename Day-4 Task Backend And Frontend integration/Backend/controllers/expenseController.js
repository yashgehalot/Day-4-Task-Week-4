const Expense = require('../models/Expense');

// 1. Create Expense
const createExpense = async (req, res) => {
  try {
    const { title, amount } = req.body;

    if (!title || !amount) {
      return res.status(400).json({ message: 'Please add all fields' });
    }

    const expense = await Expense.create({
      title,
      amount,
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Get All Expenses
const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find(); 
    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. Get Single Expense
const getExpenseById = async (req, res) => {
    try {
        const expense = await Expense.findById(req.params.id);
        if(expense) {
            res.json(expense);
        } else {
            res.status(404).json({ message: "Expense not found" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 4. Update Expense (Fixed: Removed duplicate)
const updateExpense = async (req, res) => {
    try {
        const updated = await Expense.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true }
        );
        
        if (updated) {
            res.status(200).json({ message: "Updated successfully!", data: updated });
        } else {
            res.status(404).json({ message: "Expense not found" });
        }
    } catch (err) {
        res.status(500).json({ error: "Failed to update", message: err.message });
    }
};

// 5. Delete Expense (Fixed: Removed duplicate)
const deleteExpense = async (req, res) => {
    try {
        const deleted = await Expense.findByIdAndDelete(req.params.id);
        
        if (deleted) {
            res.status(200).json({ message: "Expense deleted successfully!" });
        } else {
            res.status(404).json({ message: "Expense not found" });
        }
    } catch (err) {
        res.status(500).json({ error: "Failed to delete", message: err.message });
    }
};

// Export all functions
module.exports = { 
    createExpense, 
    getExpenses, 
    getExpenseById, 
    updateExpense, 
    deleteExpense 
};