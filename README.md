# Movie Ticket Reservation System

A complete full-stack MERN (MongoDB, Express.js, React.js, Node.js) Movie Ticket Reservation System.

## Project Structure

```
Movie-Ticket-Reservation/
├── frontend/                  # React + Vite + Tailwind CSS
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/        # Navbar, Footer, MovieCard, Loader, ProtectedRoute
│   │   ├── context/           # AuthContext
│   │   ├── hooks/             # useAuth
│   │   ├── layouts/           # MainLayout
│   │   ├── pages/             # Customer & Admin pages
│   │   ├── services/          # Axios API modules
│   │   ├── utils/             # Formatters
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── backend/                   # Node.js + Express + Mongoose
│   ├── src/
│   │   ├── config/            # Local MongoDB connection (db.js)
│   │   ├── controllers/
│   │   ├── middleware/        # Auth, Admin, Logger, Error handler
│   │   ├── models/            # User, Movie, Theatre, Screen, Show, Booking
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/             # AppError, asyncHandler, jwt, validation, seatHelper, seed
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   │   ├── unit/              # Jest unit tests (mocked models)
│   │   └── integration/       # Supertest API tests (mocked models)
│   ├── .env.example
│   ├── jest.config.js
│   └── package.json
├── .gitignore
└── README.md
```

## Prerequisites

- **Node.js** (v18+ recommended)
- **Local MongoDB** running on `mongodb://127.0.0.1:27017`
- **MongoDB Compass** (optional, to inspect `movie_ticket_reservation` collections)

## Installation & Execution

### 1. Backend Setup
```bash
cd Movie-Ticket-Reservation/backend
npm install
```
Ensure `backend/.env` exists (already configured for local MongoDB):
```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/movie_ticket_reservation
JWT_SECRET=your_local_development_secret
CLIENT_URL=http://localhost:5173
```

Optional — seed sample movies, theatres, screens, showtimes, and demo accounts:
```bash
node src/utils/seed.js
```
Demo accounts created by `seed.js`:
- **Admin**: `admin@cinema.local` / `admin123`
- **Customer**: `customer@cinema.local` / `customer123`

Start the backend server:
```bash
npm run dev
```

### 2. Frontend Setup
```bash
cd Movie-Ticket-Reservation/frontend
npm install
npm run dev
```
The frontend runs at `http://localhost:5173`.

## Automated Testing (Backend)

Automated tests use **Jest** and **Supertest** with mocked Mongoose models and do **not** connect to MongoDB:
```bash
cd Movie-Ticket-Reservation/backend
npm test
npm run test:coverage
```
