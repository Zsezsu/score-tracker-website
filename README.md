# 🎲 Score Tracker Website  

[![GitHub Repo](https://img.shields.io/badge/GitHub-Score%20Tracker-181717?style=for-the-badge&logo=github)](https://github.com/Zsezsu/score-tracker-website)  

## 🔍 Overview  
A **full-stack board game score tracker** built with **React + TypeScript + Express + MongoDB**.  

Designed to record and manage scores for board games among friends and competitive players.  
Created as a way to **practice TypeScript** and gain hands-on experience with the **MERN stack**.  

⚠️ *This project is currently in an **early development phase** — core features are functional but still evolving.*  

---

## ✨ Features  

- 🆕 Create new games and add players  
- 📊 View a table of players for each game  
- 📱 Responsive UI with Material UI components  
- 🌐 REST API for managing games and players  
- 💾 Persistent storage using MongoDB  

---

## ⚙️ Tech Stack  

**Frontend:**  
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/) [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)  

**Backend:**  
[![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/) [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)  

**Database:**  
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)  

**Styling:**  
[![MUI](https://img.shields.io/badge/MUI-007FFF?style=for-the-badge&logo=mui&logoColor=white)](https://mui.com/)  

**Routing:**  
[![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com/)  

**Version Control:**  
[![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)](https://git-scm.com/) [![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/)  


---


## ⚡ Quick start

1. **Clone the repository:**

   ```sh
   git clone https://github.com/Zsezsu/score-tracker-website.git
   cd score-tracker-website
   ```

2. **Install dependencies:**

   ```sh
   npm install
   ```

3. **Set up environment variables:**

   - Copy `.env.example` to `server/.env` and set your MongoDB URI.

4. **Run the development servers:**
   ```sh
   npm run dev
   ```
   This will start both the client (React) and server (Express) concurrently.

---

## 💻 Usage

- Open [http://localhost:5173](http://localhost:5173) in your browser to access the frontend.
- Use the "Add a new Game" button to create a game and add players.
- The games and players are stored in MongoDB and can be accessed via the REST API:
  - `GET /api/games` — List all games
  - `POST /api/games` — Create a new game

---

## 🔮 Future Plans  

#### 📊 Core Features  
- 📝 Score tracking & editing during gameplay  
- 📂 Game history & statistics  
- 🔑 Authentication for users  

#### 🎨 UX Enhancements  
- 🖌️ Improved UI/UX with more customization options  
- 📱 Better mobile responsiveness  

#### 🚀 Deployment  
- ☁️ Deploy frontend & backend to cloud platforms  

