require("dotenv/config");
const app = require("./app.js");
const db = require("./config/db.js");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

(async () => {
  const connection = await db.getConnection();
  console.log("Database connected successfully");
  connection.release();
})();
