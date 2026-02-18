const db = require("../config/db.js");

exports.getDashboard = async (req, res) => {
  try {
    // ✅ Use logged in user
    const userId = req.user.id;

    /* ==============================
       1️⃣ GET CURRENT MONTH DATES
    ============================== */

    const [dateInfo] = await db.query(`
      SELECT 
        DATE_FORMAT(CURDATE(), '%Y-%m-01') as startDate,
        LAST_DAY(CURDATE()) as endDate,
        DATE_FORMAT(CURDATE(), '%Y-%m') as currentMonth
    `);

    const { startDate, endDate, currentMonth } = dateInfo[0];

    /* ==============================
       2️⃣ MONTHLY SUMMARY
    ============================== */

    const [summaryResult] = await db.query(
      `SELECT 
        SUM(CASE WHEN type='income' THEN amount ELSE 0 END) as income,
        SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) as expense
       FROM transactions
       WHERE user_id=? AND date BETWEEN ? AND ?`,
      [userId, startDate, endDate]
    );

    const monthlyIncome = Number(summaryResult[0].income) || 0;
    const monthlyExpense = Number(summaryResult[0].expense) || 0;
    const totalBalance = monthlyIncome - monthlyExpense;

    /* ==============================
       3️⃣ SAVINGS GOAL
    ============================== */

    const targetAmount = 12000;
    const savedAmount = totalBalance;
    const remaining = Math.max(targetAmount - savedAmount, 0);

    const progress =
      savedAmount > 0
        ? Math.min(Math.round((savedAmount / targetAmount) * 100), 100)
        : 0;

    /* ==============================
       4️⃣ SPENDING TREND (Last 30 Days)
    ============================== */

    const [trendResult] = await db.query(
      `SELECT 
          DATE(date) as date,
          SUM(amount) as total
       FROM transactions
       WHERE user_id=? 
         AND type='expense'
         AND date >= CURDATE() - INTERVAL 30 DAY
       GROUP BY DATE(date)
       ORDER BY DATE(date) ASC`,
      [userId]
    );

    // ✅ Format spendingTrend
    const spendingTrend = trendResult.map(item => ({
      date: item.date.toISOString().split("T")[0],
      total: Number(item.total)
    }));

    /* ==============================
       5️⃣ BUDGET HEALTH
    ============================== */

    const [budgetResult] = await db.query(
      `SELECT 
          b.category,
          MAX(b.amount) as budgetLimit,
          IFNULL(SUM(t.amount),0) as spent
       FROM budgets b
       LEFT JOIN transactions t
          ON b.category = t.category
          AND t.user_id = b.user_id
          AND t.type='expense'
          AND t.date BETWEEN ? AND ?
       WHERE b.user_id=? AND b.month=?
       GROUP BY b.category`,
      [startDate, endDate, userId, currentMonth]
    );

    const budgetHealth = budgetResult.map(item => {
      const used = Number(item.spent);
      const limit = Number(item.budgetLimit);

      return {
        label: item.category,
        used,
        limit,
        over: used > limit
      };
    });

    /* ==============================
   6️⃣ BUDGET SUMMARY (NEW)
============================== */

// Total planned budget for this month
const totalBudgetPlanned = budgetHealth.reduce(
  (sum, item) => sum + item.limit,
  0
);

// Budget vs Income status
const budgetStatus =
  totalBudgetPlanned > monthlyIncome ? "deficit" : "healthy";

// How much extra planned over income
const deficitAmount =
  totalBudgetPlanned > monthlyIncome
    ? totalBudgetPlanned - monthlyIncome
    : 0;


    /* ==============================
       FINAL RESPONSE
    ============================== */

    res.status(200).json({
  success: true,
  message: "Dashboard data retrieved successfully",
  data: {
    summary: {
      totalBalance,
      monthlyIncome,
      monthlyExpense
    },
    savingsGoal: {
      targetAmount,
      savedAmount,
      remaining,
      progress
    },
    spendingTrend,
    budgetHealth,

    // 🔥 NEW SECTION
    budgetSummary: {
      totalBudgetPlanned,
      monthlyIncome,
      status: budgetStatus,
      deficitAmount
    }
  }
});


  } catch (error) {
    console.error("Dashboard Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};
