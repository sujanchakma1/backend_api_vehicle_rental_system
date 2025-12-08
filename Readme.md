🚗 Vehicle Rental Management — Backend
Node.js • Express.js • PostgreSQL • JWT Authentication

A production-grade, role-based backend system for managing vehicle rentals. Designed with clean architecture, secure authentication, and clear separation of admin vs. customer capabilities.

🔥 Key Highlights

Full JWT-based authentication & authorization

Role-driven access (Admin vs. Customer)

Secure password hashing with bcrypt

Vehicle availability lifecycle built in

Booking workflow with pricing logic & date validation

Prevent destructive actions (e.g., admin cannot delete users with active bookings)

PostgreSQL relational schema with clean joins

Error handling with consistent response structure

🚀 Getting Started
1. Clone Repository
git clone your-repo-url
cd vehicle-rental-backend

2. Install Dependencies
npm install

3. Environment Variables

Create a .env file:

PORT=5000

DB_USER=postgres
DB_HOST=localhost
DB_NAME=vehicle_rental
DB_PASSWORD=your_database_password
DB_PORT=5432

JWT_SECRET=your_jwt_secret

🗄 Database Requirements

The system requires three PostgreSQL tables:

users

vehicles

bookings

(Your project already includes the schema and integration.)

▶ Run the Server
npm run dev


Server starts at:

http://localhost:5000

🔐 Admin Credentials (Preloaded)
email: admin@gmail.com
password: 123456
role: admin


Use these credentials to log in and obtain a JWT token for admin routes.

🔑 Authentication Flow
1. Sign In
POST /api/v1/auth/signin


Body:

{
  "email": "admin@gmail.com",
  "password": "123456"
}

2. Include Token in Protected Routes
Authorization: Bearer <jwt_token>

📦 Core Features Breakdown
👤 User Management

Admin: full user list, update access, conditional delete

Customer: update only own profile

Safety guard: users with active bookings cannot be deleted

🚙 Vehicle Management

Admin can add, edit, delete vehicles

Automatic availability change on booking & return

Public endpoint for browsing vehicles

📝 Booking Management

Customers can create bookings

Pricing auto-calculated based on date difference

Role-based retrieval

Update workflow:

Customer → Only cancel

Admin → Mark as returned (vehicle becomes available again)

📬 API Endpoints Summary
Method	Endpoint	Description	Access
POST	/auth/signup	Register a new user	Public
POST	/auth/signin	Login & receive JWT	Public
GET	/bookings	Fetch bookings	Admin/Customer
POST	/bookings	Create a booking	Customer
PUT	/bookings/:id	Update booking status	Role-based
GET	/vehicles	Get all vehicles	Public
POST	/vehicles	Add new vehicle	Admin
🧰 Tech Stack

Node.js

Express.js

PostgreSQL

JWT Authentication

bcrypt.js

pg (node-postgres)