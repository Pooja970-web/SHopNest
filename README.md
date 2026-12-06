# 🛒 ShopNest – Full-Stack MERN E-Commerce App

A full-stack e-commerce web application built with the **MERN stack** (MongoDB, Express, React, Node.js). ShopNest lets users browse products, search, manage a cart and view their profile, backed by a REST API and a MongoDB database.

🔗 **Live Demo:** `https://superb-pavlova-6f6b5b.netlify.app`  
⚙️ **Backend API:** https://shopnest-nv4v.onrender.com/api/products  
💻 **Repository:** https://github.com/Pooja970-web/SHopNest

> The backend runs on Render's free plan, so the first request after a period of inactivity can take up to a minute.

---

## 📸 Screenshots

| Home Page | Search |
| :---: | :---: |
| ![Home Page](./docs/home.png) | ![Search Bar](./docs/searchbar.png) |

| Cart | Profile |
| :---: | :---: |
| ![Cart](./docs/cart.png) | ![Profile](./docs/profile.png) |

---

## ✨ Features

- 🛍️ Product listing with featured products
- 🔍 Product search
- 🛒 Shopping cart with add, remove and quantity update
- 🔐 User login and logout
- 👤 User profile page
- 🌱 Database seeding script for sample products
- 📱 Responsive UI

---

## 🧰 Tech Stack

**Frontend**
- React (Create React App)
- JavaScript (ES6+)
- CSS3

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB Atlas (Mongoose)

**Tools & Deployment**
- Git & GitHub
- Postman
- Render (backend), Netlify (frontend)

---

## 📂 Project Structure

```
SHopNest/
├── Backend/            # Express server, routes, models, seed script
├── frontend/           # React application
├── package.json        # Root scripts to run both apps together
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB](https://www.mongodb.com/) (local installation or a free MongoDB Atlas cluster)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Pooja970-web/SHopNest.git
cd SHopNest
```

### 2. Install all dependencies

One command installs the root, backend and frontend packages:

```bash
npm run install-all
```

### 3. Configure environment variables

Create a `.env` file inside the backend folder (use `.env.example` as a reference):

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

> Never commit your `.env` file. It is already listed in `.gitignore`.

### 4. (Optional) Seed the database with sample data

```bash
npm run seed
```

### 5. Run the app

Starts the backend and frontend together:

```bash
npm run dev
```

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000`

---

## 📜 Available Scripts

Run these from the project root:

| Command | Description |
| :--- | :--- |
| `npm run install-all` | Installs dependencies for root, backend and frontend |
| `npm run dev` | Runs backend and frontend together in development mode |
| `npm run start:backend` | Runs only the backend in development mode |
| `npm run start:frontend` | Runs only the frontend in development mode |
| `npm run seed` | Seeds the database with sample data |
| `npm run build` | Builds the frontend for production |
| `npm start` | Starts the backend server (production) |

---

## 🔌 API Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/products` | Get all products |

> Add the other routes of your backend here (login, register, cart, orders).

---

## 🚀 Deployment

The app is deployed in three parts:

| Part | Platform |
| :--- | :--- |
| Database | MongoDB Atlas |
| Backend (Express API) | Render |
| Frontend (React) | Netlify |

**Backend (Render)**
- Root Directory: `Backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment variables: `MONGO_URI`, `JWT_SECRET`

**Frontend (Netlify)**
- Base directory: `frontend`
- Build command: `npm run build`
- Publish directory: `frontend/build`
- Environment variable: `REACT_APP_API_URL` set to the Render backend URL

---

## 🎯 What This Project Demonstrates

- Building a complete full-stack application from database to user interface
- Designing and consuming REST APIs
- User authentication
- Database modeling with MongoDB and Mongoose
- Deploying a MERN app across Atlas, Render and Netlify

---

## 🔮 Future Improvements

- Online payment integration
- Product reviews and ratings
- Wishlist
- Email order confirmations

---

## 👩‍💻 Author

**Pooja Kushawaha**  
💼 LinkedIn: https://linkedin.com/in/pooja-kushawaha  
🌐 Portfolio: https://poojakushwaha.netlify.app

---

⭐ If you like this project, feel free to star the repository!
