# Paytm Clone – Digital Wallet & Payment Platform

A full-stack digital wallet and payment web application inspired by platforms like Paytm. The project allows users to create accounts, securely sign in, manage their wallet balance, and transfer money to other users.

The project focuses not only on the user interface but also on building a reliable backend for handling financial transactions.

## 🚀 Features

### 👤 User Authentication

* User registration and sign-in
* Password-based authentication
* JWT-based authentication
* Protected user routes
* Persistent login using authentication tokens

### 💰 Digital Wallet

* View wallet balance
* Send money to other registered users
* Receive money from other users
* View transaction history

### 💸 Money Transfers

* Transfer money between users
* Validate available balance before transferring
* Prevent invalid transactions
* Atomic database transactions to maintain consistency
* Automatic rollback when a transaction fails

### 📜 Transaction History

* Records transactions between users
* Displays transaction amount and involved users
* Tracks transaction status

### 🎨 Frontend

* Responsive React-based interface
* Reusable UI components
* Tailwind CSS styling
* Client-side routing
* Axios-based API communication

---

## 🛠️ Tech Stack

### Frontend

* React.js
* React Router
* Axios
* Tailwind CSS
* JavaScript

### Backend

* Node.js
* Express.js
* REST APIs
* JWT Authentication
* bcrypt

### Database

* MongoDB
* Mongoose

---

## 🏗️ Project Structure

```text
paytm/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── routes/
│   ├── middleware/
│   ├── db/
│   ├── config/
│   ├── index.js
│   ├── package.json
│   └── ...
│
└── README.md
```

---

## 🔄 Application Flow

```text
User
 │
 ▼
React Frontend
 │
 │ HTTP Requests
 ▼
Express Backend
 │
 ├── Authentication
 │
 ├── Input Validation
 │
 ├── Authorization
 │
 └── Transaction Processing
 │
 ▼
MongoDB
```

For a money transfer:

```text
User A
  │
  │ Transfer ₹X
  ▼
Backend
  │
  ├── Verify authentication
  ├── Validate receiver
  ├── Check balance
  ├── Start database transaction
  │
  ├── Deduct amount from User A
  ├── Add amount to User B
  ├── Create transaction record
  │
  └── Commit / Rollback
        │
        ▼
     Database
```

---

## 🔐 Security & Consistency

Since this application deals with wallet balances, transaction consistency is an important part of the backend design.

The application uses:

* JWT-based authentication
* Password hashing using bcrypt
* Protected API endpoints
* Server-side validation
* Database transactions for money transfers
* Atomic updates to prevent partial transfers
* Authentication middleware for protected resources

Database transactions ensure that a transfer either completes successfully or the changes are rolled back if an error occurs.

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<your-repository>.git
cd paytm
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the backend directory:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=3000
```

Do not commit your `.env` file to GitHub.

### 4. Start the backend

```bash
npm run dev
```

or

```bash
npm start
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

The frontend will then be available at the local URL provided by Vite.

---

## 📡 API Overview

### Authentication

```text
POST /api/v1/user/signup
POST /api/v1/user/signin
```

### User

```text
GET /api/v1/user/bulk
```

### Account / Wallet

```text
GET  /api/v1/account/balance
POST /api/v1/account/transfer
```

> The exact endpoints may vary depending on the current implementation.

---

## 🧪 Example Transfer

Suppose:

```text
User A Balance = ₹1,000
User B Balance = ₹500
```

User A transfers:

```text
₹200
```

After a successful transaction:

```text
User A Balance = ₹800
User B Balance = ₹700
```

If the transaction fails during processing, the database transaction is rolled back so that the balances remain consistent.

---

## 📈 Future Improvements

The project can be extended with more production-oriented payment-system features:

* Idempotency keys to prevent duplicate payments
* Refresh-token based authentication
* HTTP-only cookies
* Redis-based rate limiting
* Transaction state machine (`PENDING → PROCESSING → SUCCESS/FAILED`)
* Real-time transaction notifications using WebSockets
* Payment failure and retry handling
* Fraud/suspicious transaction detection
* Admin dashboard
* Transaction audit logs
* Optimistic locking/concurrency control
* Docker containerization
* Automated unit and integration testing
* CI/CD pipeline

---

## 🎯 Learning Objectives

This project was built to gain practical experience with:

* Full-stack web development
* REST API design
* Authentication and authorization
* Database design
* MongoDB transactions
* Financial transaction consistency
* React component architecture
* Frontend-backend integration
* Error handling
* Secure API development

---

## 📌 Disclaimer

This project is created for educational purposes and is **not affiliated with or endorsed by Paytm**. It does not process real money or connect to real payment networks.

---

## 👨‍💻 Author

**Balaji Reddy**

Built as a full-stack web development project to explore the architecture and challenges involved in building digital wallet and payment applications.
