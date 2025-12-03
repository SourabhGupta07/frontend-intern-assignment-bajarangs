🌟 Frontend + Backend Task Management System

A simple and clean full-stack application built for an internship assignment.
The project includes user authentication, protected dashboard, task management (CRUD), profile updates, and a Tailwind-powered UI.

This system helps users:

Register an account

Login securely

Manage tasks (Create / Read / Update / Delete)

Update their profile

Logout safely

All backed by Node.js, Express, MongoDB, React, and Tailwind CSS.

🚀 Live Tech Stack
Frontend

React (Vite)

React Router

Tailwind CSS v4

Axios

Context API Authentication

Backend

Node.js + Express.js

MongoDB + Mongoose

JWT Authentication

bcryptjs Password Hashing

dotenv

CORS

📁 Folder Structure
frontend-intern-assignment-bajarangs/
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Tasks.jsx
│   │   ├── components/
│   │   ├── context/AuthContext.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   ├── tailwind.config.js
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── .env
│
└── README.md

🔐 Features
🧑‍💻 Authentication

Register new users

Login with JWT

Protected routes

Logout

📝 Tasks Management

Add new tasks

Edit tasks

Delete tasks

Filter by status

Search tasks

Auto-fill sample tasks option

Clean and responsive UI

👤 Profile Section

View profile

Update name

Change password

Email displayed (read-only)

🎨 UI

Fully styled using Tailwind CSS

Responsive for all devices

Clean, modern layout

⚙️ How to Run the Project Locally
1️⃣ Clone the Repo
git clone <your-repo-link>
cd frontend-intern-assignment-bajarangs

2️⃣ Install Dependencies
Frontend
cd frontend
npm install

Backend
cd ../backend
npm install

3️⃣ Setup Environment Variables

Inside backend/.env:

PORT=5000
MONGO_URI=your_mongodb_atlas_url
JWT_SECRET=your_secret_key


To generate JWT secret:

node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

4️⃣ Start Backend
cd backend
npm run dev

5️⃣ Start Frontend

Open a new terminal:

cd frontend
npm run dev


App runs on:
👉 http://localhost:5173/

Backend runs on:
👉 http://localhost:5000/

🧪 API Endpoints Overview
Auth Routes
Method	Endpoint	Description
POST	/auth/register	Create new user
POST	/auth/login	Login user
Task Routes
Method	Endpoint	Description
GET	/tasks	Get all tasks
POST	/tasks	Create new task
PUT	/tasks/:id	Update task
DELETE	/tasks/:id	Delete task
User Routes
Method	Endpoint	Description
GET	/users/me	Get profile
PUT	/users/me	Update user
📸 Screenshots (Optional)

(Add your screenshots here once UI is ready)

Login Page  
Register Page  
Dashboard  
Tasks List  
Profile Page  

🧑‍🏫 What I Learned

This project helped me understand:

How frontend and backend communicate via APIs

JWT authentication flow

Securing routes in React

Using Context API for auth state

Tailwind CSS v4 configuration

MongoDB Atlas connection handling

Debugging backend & frontend issues
