# 🎮 Guess-Beats: The Guessing Game

A full-stack, image-based number guessing game built with **React**, **Node.js**, **Express**, and **MySQL**. Players guess the hidden number (Hearts) and carrot count from puzzle images fetched via an external API — all within a ticking countdown timer.

---

## ✨ Features

- **🔐 User Authentication** — Secure registration & login powered by JWT (HTTP-only cookies) and bcrypt password hashing.
- **🎯 Three Difficulty Levels** — Easy, Medium, and Hard — each with unique scoring and time reward/penalty rules.
- **⏱️ Timed Gameplay** — A 90-second countdown timer that increases or decreases based on guess accuracy.
- **📊 Personal Dashboard** — View your complete game history with scores, difficulty, and date played.
- **🏆 Public Leaderboard** — Compete with other players; top scores are ranked with gold, silver, and bronze highlights.
- **🖼️ External Puzzle API** — Questions are dynamically fetched from the [UoB Heart API](http://marcconrad.com/uob/heart/api.php), with a backend image proxy to handle CORS.
- **🛡️ Protected Routes** — Game, difficulty selection, dashboard, and game-over pages are accessible only to authenticated users.
- **🎨 Responsive UI** — Clean, modern design with animations, toast notifications, and a background particle effect.

---

## 🛠️ Tech Stack

| Layer        | Technology                                                    |
| ------------ | ------------------------------------------------------------- |
| **Frontend** | React, Vite, React Router, Lucide Icons, React Hot Toast      |
| **Backend**  | Node.js, Express, Axios                                       |
| **Database** | MySQL (mysql2 with connection pooling)                        |
| **Auth**     | JSON Web Tokens (JWT), bcryptjs, HTTP-only cookies            |

---

## 📁 Project Structure

```
Guess-Beats/
│
├── backend/
│   ├── server.js              # Express app entry point
│   ├── package.json
│   ├── .env                   # Environment variables (not committed)
│   ├── config/
│   │   └── db.js              # MySQL connection pool & table initialization
│   ├── controllers/
│   │   ├── authController.js  # Register, Login, Logout, Profile
│   │   ├── gameController.js  # Fetch questions & image proxy
│   │   └── scoreController.js # Save scores, get history & leaderboard
│   ├── middleware/
│   │   ├── authMiddleware.js  # JWT token verification
│   │   └── errorMiddleware.js # Centralized error handling
│   ├── models/
│   │   ├── User.js            # User CRUD operations (bcrypt hashing)
│   │   └── Score.js           # Score CRUD operations
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── gameRoutes.js
│   │   └── scoreRoutes.js
│   └── utils/
│       └── generateToken.js   # JWT token generation helper
│
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── App.jsx            # Root component with routing
        ├── main.jsx           # React entry point
        ├── index.css          # Global styles
        ├── components/
        │   ├── BackgroundAnimation.jsx
        │   ├── KeypadCarrots.jsx
        │   ├── KeypadSolution.jsx
        │   ├── Navbar.jsx
        │   ├── ProtectedRoute.jsx
        │   └── Timer.jsx
        ├── pages/
        │   ├── CoverPage.jsx
        │   ├── LoginPage.jsx
        │   ├── RegisterPage.jsx
        │   ├── DifficultyPage.jsx
        │   ├── GamePage.jsx
        │   ├── GameOverPage.jsx
        │   ├── DashboardPage.jsx
        │   └── LeaderboardPage.jsx
        ├── context/
        │   └── AuthContext.jsx # Global auth state via React Context
        └── services/
            ├── authService.js
            ├── gameService.js
            └── scoreService.js
```

---

## 🎲 Game Rules

Each round, the player is shown a hidden puzzle image and must guess two values:

| Outcome               | Easy             | Medium           | Hard             |
| ---------------------- | ---------------- | ---------------- | ---------------- |
| ✅ Both Correct        | +10 pts, +10s    | +10 pts, +15s    | +15 pts, +20s    |
| ❤️ Hearts Only Correct | +10 pts, +0s     | +10 pts, +0s     | +10 pts, +0s     |
| 🥕 Carrots Only Correct| +0 pts, +5s      | +0 pts, +5s      | +0 pts, +5s      |
| ❌ Both Wrong          | +0 pts, −5s      | +0 pts, −10s     | +0 pts, −15s     |

- **Starting Time**: 90 seconds
- The game ends when the timer reaches **0**. Your score is saved automatically.

---

## 🚀 Setup & Installation

> **Prerequisites**: Node.js (v18+), npm, and a running MySQL server.

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/guess-beats.git
cd guess-beats
```

### 2. Set Up the Database

Make sure your MySQL server is running, then create the database:

```sql
CREATE DATABASE IF NOT EXISTS guessing_game_db;
```

> **Note**: The application will automatically create the required `users` and `scores` tables on first startup.

### 3. Backend Setup (Terminal 1)

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_key_12345
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=guessing_game_db
```

Start the backend server:

```bash
npm run dev
```

✅ You should see: `MySQL Database connected and tables ensured.`

The server will start on **http://localhost:5000**

### 4. Frontend Setup (Terminal 2)

```bash
cd frontend
npm install
npm run dev
```

The React app will start on **http://localhost:5173**

### 5. Open the App

Navigate to **http://localhost:5173** in your browser and start playing!

---

## 🔌 API Endpoints

### Authentication

| Method | Endpoint              | Access  | Description           |
| ------ | --------------------- | ------- | --------------------- |
| POST   | `/api/auth/register`  | Public  | Register a new user   |
| POST   | `/api/auth/login`     | Public  | Login & receive JWT   |
| POST   | `/api/auth/logout`    | Public  | Logout & clear cookie |
| GET    | `/api/auth/profile`   | Private | Get user profile      |

### Game

| Method | Endpoint                | Access  | Description                      |
| ------ | ----------------------- | ------- | -------------------------------- |
| GET    | `/api/game/question`    | Private | Fetch a new puzzle from the API  |
| GET    | `/api/game/image-proxy` | Private | Proxy image to avoid CORS issues |

### Scores

| Method | Endpoint                 | Access  | Description              |
| ------ | ------------------------ | ------- | ------------------------ |
| POST   | `/api/scores/save`       | Private | Save a game score        |
| GET    | `/api/scores/my-scores`  | Private | Get current user's scores|
| GET    | `/api/scores/leaderboard`| Public  | Get the top 100 players  |

---

## 📄 License

This project was developed as a coursework submission for the **Data Structures & Algorithms** module at the **University of Bedfordshire**.