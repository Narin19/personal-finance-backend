const db = require("../config/db.js");

exports.createTransaction = async (req, res) => {
  try {
    const { type, category, description, amount, date } = req.body;
    const userId = req.user.id;

    if (!type || !amount || !date) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    // ✅ CHECK: If expense, verify income exists
    if (type === "expense") {
      const [incomeCheck] = await db.query(
        `SELECT COUNT(*) as totalIncome
         FROM transactions
         WHERE user_id=? AND type='income'`,
        [userId]
      );

      if (incomeCheck[0].totalIncome === 0) {
        return res.status(400).json({
          message: "You must add income before adding expenses"
        });
      }

      // ✅ CHECK: Verify sufficient balance for expense
      const [balanceCheck] = await db.query(
        `SELECT 
           SUM(CASE WHEN type='income' THEN amount ELSE 0 END) as totalIncome,
           SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) as totalExpense
         FROM transactions
         WHERE user_id=?`,
        [userId]
      );

      const currentIncome = Number(balanceCheck[0].totalIncome) || 0;
      const currentExpense = Number(balanceCheck[0].totalExpense) || 0;
      const currentBalance = currentIncome - currentExpense;

     if (amount > currentBalance) {
  return res.status(400).json({
    success: false,
    message: `Transaction declined. Available balance: ₹${currentBalance}.`
  });
}
    }

    // ✅ Insert transaction
    await db.query(
      `INSERT INTO transactions 
      (user_id, type, category, description, amount, date)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, type, category, description, amount, date]
    );

    // ✅ Insert budget record for the category if it doesn't exist
    const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM format
    
    // Check if budget already exists for this category and month
    const [existingBudget] = await db.query(
      `SELECT id FROM budgets 
       WHERE user_id=? AND category=? AND month=?`,
      [userId, category, currentMonth]
    );

    // If no budget exists, create one with default amount
    if (existingBudget.length === 0) {
      const defaultBudgetAmount = type === 'expense' ? amount * 2 : 1000; // Default budget logic
      await db.query(
        `INSERT INTO budgets (user_id, category, amount, month)
         VALUES (?, ?, ?, ?)`,
        [userId, category, defaultBudgetAmount, currentMonth]
      );
    }

    res.status(201).json({
      message: "Transaction created successfully"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};



// get 
exports.getTransactions = async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await db.query(
      `SELECT * FROM transactions 
       WHERE user_id = ?
       ORDER BY date DESC`,
      [userId]
    );

    res.json(rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// update 
exports.updateTransaction = async (req, res) => {
  try {
    const transactionId = req.params.transactionId;
    const { type, category, description, amount, date } = req.body;
    const userId = req.user.id;

    await db.query(
      `UPDATE transactions
       SET type=?, category=?, description=?, amount=?, date=?
       WHERE id=? AND user_id=?`,
      [type, category, description, amount, date, transactionId, userId]
    );

    res.json({ message: "Transaction updated successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// delete
exports.deleteTransaction = async (req, res) => {
    
  try {
    const transactionId = req.params.transactionId;
    const userId = req.user.id;

    await db.query(
      `DELETE FROM transactions 
       WHERE id=? AND user_id=?`,
      [transactionId, userId]
    );

    res.json({ message: "Transaction deleted successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
