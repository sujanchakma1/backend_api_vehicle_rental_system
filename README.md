# 🚗 Vehicle Rental Management — Backend

**Node.js • Express.js • PostgreSQL • JWT Authentication**

A production-grade, role-based backend system for managing vehicle rentals. Built with clean architecture, secure authentication, and clear separation of admin vs. customer capabilities.

---

## 🔥 Key Features

* Full JWT-based authentication & authorization
* Role-driven access control (Admin vs. Customer)
* Secure password hashing with bcrypt
* Vehicle availability lifecycle management
* Booking workflow with pricing logic & date validation
* Prevent destructive actions (e.g., admin cannot delete users with active bookings)
* PostgreSQL relational schema with clean joins
* Consistent error handling with structured responses

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/sujanchakma1/backend_api_vehicle_rental_system.git
cd backend_api_vehicle_rental_system
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env` file with:

```env
PORT=5000
CONNECTION_STR = your neonDb connectionStr
JWT_SECRET=your_jwt_secret
```

---

## 🗄 Database Requirements

The system requires three PostgreSQL tables:

* `users`
* `vehicles`
* `bookings`

*(Schema and integration are pre-configured in the project.)*

---

## ▶ Run the Server

```bash
npm run dev
```

Server will start at:

```
https://vehicle-rental-system-seven-xi.vercel.app
```

---

## 🔐 Admin Credentials (Preloaded)

```
email: admin@gmail.com
password: 123456
role: admin
```

Use these credentials to log in and obtain a JWT token for admin routes.

---

## 🔑 Authentication Flow

### 1. Sign In

**POST** `/api/v1/auth/signin`

Body:

```json
{
  "email": "admin@gmail.com",
  "password": "123456"
}
```

### 2. Include Token in Protected Routes

```
Authorization: Bearer <jwt_token>
```

---

## 📦 Core Features

### 👤 User Management

* **Admin:** full user list, update access, conditional delete
* **Customer:** update own profile only
* Safety guard: users with active bookings cannot be deleted

### 🚙 Vehicle Management

* Admin can add, edit, delete vehicles
* Automatic availability change on booking & return
* Public endpoint for browsing vehicles

### 📝 Booking Management

* Customers can create bookings
* Pricing auto-calculated based on date difference
* Role-based retrieval:

  * Customer → Only cancel
  * Admin → Mark as returned (vehicle becomes available again)

---

## 📬 API Endpoints Summary

| Method | Endpoint      | Description           | Access         |
| ------ | ------------- | --------------------- | -------------- |
| POST   | /auth/signup  | Register a new user   | Public         |
| POST   | /auth/signin  | Login & receive JWT   | Public         |
| GET    | /bookings     | Fetch bookings        | Admin/Customer |
| POST   | /bookings     | Create a booking      | Customer       |
| PUT    | /bookings/:id | Update booking status | Role-based     |
| GET    | /vehicles     | Get all vehicles      | Public         |
| POST   | /vehicles     | Add new vehicle       | Admin          |

---

## 🧰 Tech Stack

* Node.js
* Express.js
* PostgreSQL
* JWT Authentication
* bcrypt.js
* pg (node-postgres)

---

This README is structured for clarity, highlights all core features, and makes it easy for contributors or users to get started immediately.
