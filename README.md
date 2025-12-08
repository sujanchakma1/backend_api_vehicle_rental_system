🚗 Vehicle Rental Management — Backend (Node.js + Express + PostgreSQL)

A role-based vehicle rental backend system with JWT authentication, admin controls, customer bookings, and secure data handling.

🔧 Project Setup
1️⃣ Clone Repository
git clone your-repo-url
cd vehicle-rental-backend

2️⃣ Install Dependencies
npm install

3️⃣ Create .env File
PORT=5000

DB_USER=postgres
DB_HOST=localhost
DB_NAME=vehicle_rental
DB_PASSWORD=your_database_password
DB_PORT=5432

JWT_SECRET=your_jwt_secret

🗄 Database Setup

PostgreSQL এ নিচের তিনটি টেবিল থাকতে হবে:

users

vehicles

bookings

(তুমার প্রজেক্টে already structured আছে।)

▶ Run Project
npm run dev


Server will start at:

http://localhost:5000

🔐 Admin Login Credentials

Ready-made admin account:

email: admin@gmail.com
password: 123456
role: admin

🔑 Authentication Flow
👉 Login to get JWT Token
POST /api/v1/auth/signin


Body:

{
  "email": "admin@gmail.com",
  "password": "123456"
}

👉 Use Token for all protected routes
Authorization: Bearer <jwt_token>

📦 Core Features
👤 Users

Admin can manage all users

Admin cannot delete a user who has active bookings

Customers can update only their own profile

🚙 Vehicles

Add / Update / Delete (Admin Only)

Auto-update availability on booking

📘 Bookings

Create booking

Booking list based on role

Admin → sees all bookings

Customer → sees own bookings

Booking update

Customer → can only cancel

Admin → can mark returned

📬 API Endpoints Overview
Method	Endpoint	Description	Access
POST	/auth/signup	Register	Public
POST	/auth/signin	Login & JWT	Public
GET	/bookings	Get bookings	Admin/Customer
POST	/bookings	Create booking	Customer
PUT	/bookings/:id	Update status	Role-based
GET	/vehicles	Get all vehicles	Public
POST	/vehicles	Add new vehicle	Admin
🧑‍💻 Tech Stack

Node.js

Express.js

PostgreSQL

JWT Authentication

bcrypt Password Hashing
