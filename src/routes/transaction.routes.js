const express = require("express");
const router = express.Router();

const {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
} = require("../controllers/transaction.controller");

const { protect } = require("../middleware/auth.middleware");

router.post("/", protect, createTransaction);
router.get("/", protect, getTransactions);
router.put("/:transactionId", protect, updateTransaction);
router.delete("/:transactionId", protect, deleteTransaction);


//REST API/ RESTFULL API
//student: post
//student/:id: get
//student/:id: put
//student/:id: delete
// REST API vs REST API vs RESTFULL API


module.exports = router;
