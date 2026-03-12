# 📚 StudyMate — Student Productivity Platform

A full-stack MERN web application that serves as an all-in-one academic workspace for students. Manage your notes, weekly timetable, and tasks in one clean, modern interface.

## ✨ Features

- 🔐 **Authentication** — JWT-based secure signup & login
- 📁 **Notes** — Create, edit, delete notes organized by subject with file attachment support (PDFs, images, docs)
- 📅 **Timetable** — Interactive weekly schedule with add/edit/delete events, repeat options (daily/weekly/once), and Google Calendar-inspired UX
- ✅ **To-Do** — Task manager with priority levels, due dates, subject tagging, progress tracking, and overdue detection

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| File Upload | Multer |
| Styling | Custom CSS, Google Fonts |

## 📁 Project Structure
```
StudyMate/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── middleware/       # JWT auth middleware
│   └── server.js        # Express entry point
│
└── frontend/
    └── src/
        ├── context/     # Auth context
        ├── components/  # Sidebar
        ├── pages/       # Dashboard, Notes, Calendar, Todo
        └── index.css    # Global styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### 1. Clone the repo
```bash
git clone https://github.com/yourusername/studymate.git
cd studymate
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create a `.env` file:
```
MONGO_URI=mongodb://localhost:27017/studymate
JWT_SECRET=your_secret_key
PORT=5000
```
```bash
node server.js
```

### 3. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`

## 📡 API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/signup | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/notes | Get all notes |
| POST | /api/notes | Create note |
| PUT | /api/notes/:id | Update note |
| DELETE | /api/notes/:id | Delete note |
| POST | /api/notes/:id/upload | Upload file to note |
| GET | /api/events | Get timetable events |
| POST | /api/events/seed | Seed default timetable |
| GET | /api/todos | Get all todos |
| POST | /api/todos | Create todo |
| PUT | /api/todos/:id/toggle | Toggle complete |
| DELETE | /api/todos/:id | Delete todo |

## 🔮 Planned Features
- Study Analytics Dashboard
- Exam schedule tracker
- Google Calendar sync
- Collaborative notes

------