require('dotenv').config();
const db = require("./config/db.js");
const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth.routes.js");
const transactionRoutes = require("./routes/transaction.routes.js");
const dashboardRoutes = require("./routes/dashboard.routes");


const app = express();

app.use(cors());
app.use(express.json());


// Test route
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});
// Routes
app.use("/api/v1/auth", authRoutes);


//transactionRoutes 

app.use("/api/v1/transactions", transactionRoutes);

//dashboardRoutes
app.use("/api/v1/dashboard", dashboardRoutes);

module.exports = app;
// DB test
// db.getConnection()
//   .then(() => console.log("DB connected ✅"))
//   .catch(err => console.error("DB connection failed ❌", err));

// // Server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
