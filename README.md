# 📚 StudyMate — Student Productivity Platform

A full-stack MERN web app serving as an all-in-one academic workspace. Manage notes, weekly timetable, and tasks in one clean interface.

## Features
- 🔐 JWT-based authentication
- 📁 Notes with file attachment support (PDFs, images, docs)
- 📅 Interactive timetable with weekly repeat, add/edit/delete events
- ✅ To-Do list with priorities, due dates, and progress tracking

## Tech Stack
React · Node.js · Express · MongoDB · JWT · Multer · Vite

## Getting Started

**Backend**
```bash
cd backend
npm install
# add .env with MONGO_URI, JWT_SECRET, PORT
node server.js
```

**Frontend**
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`

## .env (backend)
```
MONGO_URI=mongodb://localhost:27017/studymate
JWT_SECRET=your_secret_key
PORT=5000
```