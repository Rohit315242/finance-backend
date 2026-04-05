# Finance Dashboard Backend

A backend API built using Node.js, Express, and MongoDB for managing financial records with role-based access control.



##  Features

* User Registration & Login
* JWT Authentication
* Role-Based Access (Admin / Analyst / Viewer)
* Create & Manage Financial Records
* Dashboard Summary (Income, Expense, Balance)
* Category Breakdown
* Input Validation & Error Handling


## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT (jsonwebtoken)
* bcryptjs
* express-validator
* dotenv
* morgan
* cors


##  Setup Instructions

### 1. Install dependencies

npm install

### 2. Create .env file

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

### 3. Run server

npm start

Server will run on:
http://localhost:5000



## 🔐 Authentication

For protected routes, use:

Authorization: Bearer YOUR_TOKEN



## 📌 API Endpoints

### Auth

POST /api/auth/register
POST /api/auth/login


### Records

POST /api/records
GET /api/records
PATCH /api/records/:id
DELETE /api/records/:id



### Dashboard

GET /api/dashboard/summary
GET /api/dashboard/category-breakdown
GET /api/dashboard/recent-activity


### Users

GET /api/users
PATCH /api/users/:id



## Tested APIs

* Register User
* Login User
* Create Record
* Get Records
* Dashboard Summary
* Category Breakdown
* Get All Users


## 📊 Sample Output

{
"totalIncome": 50000,
"totalExpense": 8000,
"netBalance": 42000
}



## 👨‍💻 Author

Rohit Gavali
