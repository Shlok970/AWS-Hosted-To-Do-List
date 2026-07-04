# ☁️ Cloud-Based To-Do List Application

A full-stack To-Do List Application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring JWT authentication, cloud database (MongoDB Atlas), and deployment readiness for AWS Elastic Beanstalk.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation Guide](#installation-guide)
- [MongoDB Atlas Setup](#mongodb-atlas-setup)
- [Environment Variables](#environment-variables)
- [Running Locally](#running-locally)
- [API Documentation](#api-documentation)
- [AWS Elastic Beanstalk Deployment](#aws-elastic-beanstalk-deployment)

---

## ✨ Features

- **User Authentication** — Register and Login with JWT tokens
- **Task Management** — Create, Read, Update, Delete tasks
- **Task Status** — Mark tasks as Pending or Completed
- **Search** — Search tasks by title
- **Filter** — Filter tasks by status (All, Pending, Completed)
- **Due Dates** — Assign due dates to tasks
- **Secure** — Passwords hashed with bcrypt, JWT-protected routes
- **Responsive UI** — Clean, mobile-friendly design
- **Cloud Database** — MongoDB Atlas (cloud-hosted)
- **Deployment Ready** — Prepared for AWS Elastic Beanstalk

---

## 🛠️ Tech Stack

| Layer      | Technology         |
|------------|--------------------|
| Frontend   | React.js, React Router, Axios, Plain CSS |
| Backend    | Node.js, Express.js |
| Database   | MongoDB Atlas      |
| Auth       | JWT, bcryptjs      |
| Deployment | AWS Elastic Beanstalk |

---

## 📁 Project Structure

```
todo-list-app/
├── frontend/                    # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── Navbar.js
│   │   │   ├── TaskCard.js
│   │   │   ├── TaskForm.js
│   │   │   ├── SearchBar.js
│   │   │   └── FilterBar.js
│   │   ├── pages/               # Page components
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Dashboard.js
│   │   ├── services/            # API service modules
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   └── taskService.js
│   │   ├── context/             # React Context
│   │   │   └── AuthContext.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── backend/                     # Express backend
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── server.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## 📦 Prerequisites

Make sure you have the following installed:

- **Node.js** (v16 or higher) — [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** — [Download](https://git-scm.com/)
- **MongoDB Atlas Account** — [Sign Up Free](https://www.mongodb.com/atlas)

---

## 🚀 Installation Guide

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/todo-list-app.git
cd todo-list-app
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### Step 4: Set Up Environment Variables

See the [Environment Variables](#environment-variables) section below.

---

## 🍃 MongoDB Atlas Setup

Follow these steps to set up your free cloud database:

### 1. Create an Account
- Go to [MongoDB Atlas](https://www.mongodb.com/atlas) and sign up for a free account.

### 2. Create a New Cluster
- Click **"Build a Database"**
- Select **"M0 Free Tier"** (Shared)
- Choose a cloud provider and region (any is fine)
- Click **"Create Cluster"**

### 3. Create a Database User
- Go to **Database Access** in the left sidebar
- Click **"Add New Database User"**
- Choose **"Password"** authentication
- Enter a username and password (remember these!)
- Set privileges to **"Read and write to any database"**
- Click **"Add User"**

### 4. Whitelist Your IP Address
- Go to **Network Access** in the left sidebar
- Click **"Add IP Address"**
- Click **"Allow Access from Anywhere"** (for development; restrict in production)
- Click **"Confirm"**

### 5. Get Your Connection String
- Go to **Database** in the left sidebar
- Click **"Connect"** on your cluster
- Choose **"Connect your application"**
- Select **Driver: Node.js**, **Version: 5.5 or later**
- Copy the connection string — it looks like:
  ```
  mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
  ```
- Replace `<username>` and `<password>` with your database user credentials
- Add your database name before the `?`: 
  ```
  mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/todoapp?retryWrites=true&w=majority
  ```

---

## 🔐 Environment Variables

### Backend (`backend/.env`)

Create a `.env` file in the `backend/` directory:

```env
PORT=5000
MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/todoapp?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this
```

| Variable      | Description                        |
|---------------|------------------------------------|
| `PORT`        | Port number for the backend server |
| `MONGODB_URI` | MongoDB Atlas connection string    |
| `JWT_SECRET`  | Secret key for JWT token signing   |

### Frontend (`frontend/.env`)

Create a `.env` file in the `frontend/` directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

| Variable            | Description                     |
|---------------------|---------------------------------|
| `REACT_APP_API_URL` | Backend API URL                 |

> **Note:** `.env.example` files are provided in both directories as templates.

---

## ▶️ Running Locally

### Start the Backend Server

```bash
cd backend
npm run dev
```

The backend will start on `http://localhost:5000`.

### Start the Frontend Development Server

Open a new terminal:

```bash
cd frontend
npm start
```

The frontend will start on `http://localhost:3000`.

### Access the Application

Open your browser and go to: **http://localhost:3000**

---

## 📖 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

| Method | Endpoint             | Description         | Auth Required |
|--------|----------------------|---------------------|---------------|
| POST   | `/api/auth/register` | Register a new user | No            |
| POST   | `/api/auth/login`    | Login user          | No            |

#### Register — `POST /api/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "64a...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login — `POST /api/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "64a...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Task Endpoints (All require Authentication)

Include the JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

| Method | Endpoint                    | Description           |
|--------|-----------------------------|-----------------------|
| GET    | `/api/tasks`                | Get all user's tasks  |
| POST   | `/api/tasks`                | Create a new task     |
| PUT    | `/api/tasks/:id`            | Update a task         |
| DELETE | `/api/tasks/:id`            | Delete a task         |
| PATCH  | `/api/tasks/:id/complete`   | Mark task as complete |

#### Get Tasks — `GET /api/tasks`

**Query Parameters:**
| Parameter | Description                     |
|-----------|---------------------------------|
| `search`  | Search tasks by title           |
| `status`  | Filter by status (Pending/Completed) |

**Example:** `GET /api/tasks?search=homework&status=Pending`

**Response (200):**
```json
[
  {
    "_id": "64a...",
    "title": "Complete homework",
    "description": "Math assignment chapter 5",
    "dueDate": "2026-07-10T00:00:00.000Z",
    "status": "Pending",
    "userId": "64a...",
    "createdAt": "2026-07-05T10:00:00.000Z"
  }
]
```

#### Create Task — `POST /api/tasks`

**Request Body:**
```json
{
  "title": "Complete homework",
  "description": "Math assignment chapter 5",
  "dueDate": "2026-07-10"
}
```

**Response (201):** Returns the created task object.

#### Update Task — `PUT /api/tasks/:id`

**Request Body:**
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "dueDate": "2026-07-15"
}
```

**Response (200):** Returns the updated task object.

#### Delete Task — `DELETE /api/tasks/:id`

**Response (200):**
```json
{
  "message": "Task deleted successfully"
}
```

#### Complete Task — `PATCH /api/tasks/:id/complete`

**Response (200):** Returns the task with `status: "Completed"`.

---

## ☁️ AWS Elastic Beanstalk Deployment

### Prerequisites
- AWS Account — [Sign Up](https://aws.amazon.com/)
- AWS CLI installed — [Install Guide](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
- EB CLI installed — `pip install awsebcli`

### Step 1: Prepare the Frontend Build

```bash
cd frontend
npm run build
```

This creates a `build/` folder with production-ready static files.

### Step 2: Configure Backend to Serve Frontend

In production, the Express backend serves the React build files. The `server.js` is already configured for this. Copy the frontend build to the backend:

```bash
# From the project root
cp -r frontend/build backend/client-build
```

### Step 3: Initialize Elastic Beanstalk

```bash
cd backend
eb init
```

- Select your region
- Create a new application (e.g., "todo-list-app")
- Select **Node.js** as the platform
- Choose the latest Node.js version

### Step 4: Create an Environment

```bash
eb create todo-list-env
```

### Step 5: Set Environment Variables

```bash
eb setenv MONGODB_URI="your_mongodb_atlas_connection_string" JWT_SECRET="your_secret_key" NODE_ENV=production
```

### Step 6: Deploy

```bash
eb deploy
```

### Step 7: Open the Application

```bash
eb open
```

### Important Notes for Production

1. **MongoDB Atlas Network Access:** Add the Elastic Beanstalk IP address (or allow all IPs) in MongoDB Atlas Network Access settings.
2. **HTTPS:** Configure HTTPS using an SSL certificate in the EB environment.
3. **Environment Variables:** Never commit `.env` files. Use EB environment properties instead.

---

## 👨‍💻 Authors

- **Your Name** — Second Year Engineering Student

## 📄 License

This project is for educational purposes as a college mini project.
