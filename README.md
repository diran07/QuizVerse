# Hexagon Quiz  
A full-stack interactive quiz application with real-time scoring, clean UI, authentication, and result tracking.

---

## 🚀 Features

### 🎯 Core Functionality
- Technology-based quizzes (HTML, CSS, JS, React, Node, MongoDB, Python, C++, Java, Bootstrap)
- Difficulty levels: **Basic**, **Intermediate**, **Advanced**
- Instant scoring with animations
- Result auto-saving after quiz completion
- Performance badges (Excellent / Good / Average / Needs Work)

### 👤 User System
- JWT-based authentication
- Signup + Login with validation
- Secure password handling
- Auth-protected routes (results page)

### 📊 Smart Result Tracking
- Saves:
  - tech category  
  - level  
  - correct / wrong  
  - total questions  
  - score %  
  - performance classification  
- Results grouped by technology on frontend
- Filters to view specific tracks

### 🖥 Frontend (React + Vite)
- Clean, responsive UI  
- Tailwind-styled components  
- Dynamic quiz engine  
- Result cards + modern design system  
- Smooth animations + transitions

### 🛠 Backend (Node + Express)
- REST API architecture
- JWT auth
- MongoDB models for users + results
- Proper error handling  
- Validation on routes  
- Secure token middleware  

---

## 📂 Project Structure

hexagon-quiz/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── .gitignore
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── middleware/
│   ├── server.js
│   ├── package.json
│   └── .gitignore
│
└── README.md



---

## 🔧 Environment Variables

### **Backend `/backend/.env`:**

PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_here

shell
Copy code

> ⚠️ Never commit this file.

### **Frontend** does not require a .env unless you decide to expose the API URL:

VITE_API_URL=http://localhost:4000


---

## 📦 Installation

### 1️⃣ Clone the repo

```bash
git clone https://github.com/your-username/hexagon-quiz.git
cd hexagon-quiz
🖥 Frontend Setup
bash
Copy code
cd frontend
npm install
npm run dev
Frontend will run at:

arduino
Copy code
http://localhost:5173
🛠 Backend Setup
bash
Copy code
cd backend
npm install
npm run dev
Backend will run at:

arduino
Copy code
http://localhost:4000
🛣 API Routes
Auth
Method	Endpoint	Description
POST	/api/auth/register	Register new user
POST	/api/auth/login	Login user
GET	/api/auth/me	Validate JWT + get profile

Results
Method	Endpoint	Description
POST	/api/results	Save quiz result
GET	/api/results	Get all results for logged-in user
GET	/api/results?technology=css	Filter results
