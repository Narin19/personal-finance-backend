# Personal Finance Backend API

This backend service is built using **Node.js, Express, and MySQL**.  
It provides authentication APIs with secure password hashing and JWT-based authentication.

This backend is part of a **Personal Finance & Budgeting Application**.

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MySQL
- bcryptjs (password hashing)
- jsonwebtoken (JWT authentication)
- dotenv
- mysql2

---

## 📂 Folder Structure

```txt
backend/
├── src/
│   ├── app.js                # Main entry point
│   ├── config/
│   │   └── db.js             # Database connection
│   ├── controllers/
│   │   └── auth.controller.js
│   ├── routes/
│   │   └── auth.routes.js
│   └── middleware/
│       └── auth.middleware.js
├── .env
├── package.json
└── README.md
