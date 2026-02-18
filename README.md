# Personal Finance Backend API

This backend service is built using **Node.js, Express, and MySQL**.  
It provides a complete personal finance management system with authentication, transaction tracking, budget management, and dashboard analytics.

This backend is part of a **Personal Finance & Budgeting Application**.

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MySQL
- bcrypt (password hashing)
- jsonwebtoken (JWT authentication)
- dotenv
- mysql2
- cors

---

## 📂 Folder Structure

```txt
backend/
├── src/
│   ├── app.js                      # Express app configuration
│   ├── server.js                   # Server entry point
│   ├── config/
│   │   └── db.js                   # Database connection
│   ├── controllers/
│   │   ├── auth.controller.js      # Authentication logic
│   │   ├── transaction.controller.js # Transaction management
│   │   └── dashboard.controller.js  # Dashboard analytics
│   ├── routes/
│   │   ├── auth.routes.js          # Authentication routes
│   │   ├── transaction.routes.js   # Transaction routes
│   │   └── dashboard.routes.js     # Dashboard routes
│   ├── middleware/
│   │   └── auth.middleware.js      # JWT authentication middleware
│   └── db/
│       └── script.sql              # Database schema
├── .env                            # Environment variables
├── package.json
└── README.md
```

---

## 🚀 Features

- **User Authentication**: Register and login with secure password hashing
- **Transaction Management**: Add, view, and manage income/expense transactions
- **Budget Tracking**: Set and monitor budget limits by category
- **Dashboard Analytics**: Get insights into spending patterns and financial summaries
- **JWT-based Security**: Protected routes with token authentication

---

## 📡 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - User login

### Transactions
- `GET /api/v1/transactions` - Get all user transactions
- `POST /api/v1/transactions` - Add new transaction
- `PUT /api/v1/transactions/:id` - Update transaction
- `DELETE /api/v1/transactions/:id` - Delete transaction

### Dashboard
- `GET /api/v1/dashboard/summary` - Get financial summary
- `GET /api/v1/dashboard/spending-by-category` - Get spending breakdown by category
- `GET /api/v1/dashboard/budget-status` - Get budget vs actual spending

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MySQL database
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://gitlab.com/narinmandrawlia/personal-finance-backend.git
   cd personal-finance-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=your_mysql_user
   DB_PASSWORD=your_mysql_password
   DB_NAME=personal_finance
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   ```

4. **Set up the database**
   - Create a MySQL database named `personal_finance`
   - Run the database script:
   ```bash
   mysql -u your_user -p personal_finance < src/db/script.sql
   ```

5. **Start the server**
   ```bash
   # Development mode (with nodemon)
   npm run dev
   
   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`

---

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected routes with authentication middleware
- CORS enabled for cross-origin requests

---

## 📊 Database Schema

The application uses three main tables:

- **users**: User authentication and profile information
- **transactions**: Financial transactions (income/expenses)
- **budgets**: Budget limits by category and month

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the ISC License.
