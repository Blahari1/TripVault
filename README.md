# 🌍 TripVault

A full-stack MERN Travel Memory Journal application where users can securely manage their travel experiences. Users can register, log in, and create, view, update, and delete their personal trips with JWT authentication.

> Built as part of the TripVault Virtual Internship (Week 1 & Week 2)

---

## 📸 Features

### 🔐 Authentication

- User Registration
- User Login
- JWT Authentication
- Password Hashing using bcrypt
- Protected Routes
- Logout

---

### ✈️ Trip Management

- Create Trip
- View Trips
- Edit Trip
- Delete Trip
- Search Trips
- Sort Trips
- Dashboard Statistics

---

### 📊 Dashboard

- Total Trips
- Average Rating
- Total Destinations
- Responsive Cards
- Professional UI

---

## 🛠 Tech Stack

### Frontend

- React.js
- Vite
- React Router DOM
- Axios
- React Icons
- CSS3

### Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs
- dotenv
- cors

---

## 📂 Folder Structure

```
TripVault
│
├── client
│   ├── src
│   │   ├── components
│   │   ├── context
│   │   ├── pages
│   │   ├── services
│   │   ├── styles
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── utils
│   ├── index.js
│   └── package.json
│
└── README.md
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/tripvault.git
```

```
cd tripvault
```

---

## Backend Setup

```
cd server
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=5000

MONGO_URI=YOUR_MONGODB_CONNECTION_STRING

JWT_SECRET=YOUR_SECRET_KEY
```

Start backend

```bash
npm run dev
```

---

## Frontend Setup

```
cd client
```

Install dependencies

```bash
npm install
```

Run frontend

```bash
npm run dev
```

Application will run at

```
http://localhost:5173
```

---

# 🔗 API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/register` | Register User |
| POST | `/api/auth/login` | Login User |
| GET | `/api/auth/me` | Logged-in User |

---

## Trips

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/trips` | Create Trip |
| GET | `/api/trips` | Get All Trips |
| GET | `/api/trips/:id` | Get Single Trip |
| PUT | `/api/trips/:id` | Update Trip |
| DELETE | `/api/trips/:id` | Delete Trip |

---

# 🔒 Authentication

The application uses **JWT (JSON Web Tokens)** for authentication.

Protected routes require

```
Authorization: Bearer <JWT_TOKEN>
```

---

# 💾 Database

MongoDB Atlas

Collections

- Users
- Trips

---

# 📸 Screenshots

### Login

_Add Login Screenshot_

### Register

_Add Register Screenshot_

### Dashboard

_Add Dashboard Screenshot_

### Create Trip

_Add Create Trip Screenshot_

---

# 🎯 Future Improvements

- Upload Trip Images
- Public Profiles
- Like & Comment Trips
- Map Integration
- Weather API
- Export Trips
- Dark Mode
- Notifications
- Trip Sharing

---

# 👩‍💻 Author

**B. Lahari**

GitHub

https://github.com/Blahari1

LinkedIn

https://www.linkedin.com/in/lahari191005

---

# ⭐ Acknowledgements

Developed as part of the **TripVault Virtual Internship Program** using the MERN Stack.
