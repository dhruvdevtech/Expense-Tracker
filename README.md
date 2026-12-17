# 💰 Expense Tracker

A full-stack **MERN Stack Expense Tracker** that helps users manage their income and expenses, monitor financial activities, and understand their spending habits through interactive data visualizations.

## ✨ Features

### 🔐 User Authentication
- User registration and login.
- User logout functionality.
- Cookie-based authentication.
- Protected routes for authenticated users.

### 💸 Transaction Management
- Add new income and expense transactions.
- View all transactions.
- Update existing transactions.
- Delete transactions.
- View recent transactions.
- Organize transactions by category.

### 📊 Financial Dashboard
- Overview of total income and expenses.
- Monthly balance tracking.
- Category-wise transaction analysis.
- Interactive charts for financial data visualization.

### 🎨 User Interface
- Separate Income and Expense sections.
- Interactive transaction cards.
- Add and edit transactions through modal forms.
- Responsive and user-friendly interface.

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Mantine UI
- Recharts
- React Router
- Axios

### Backend
- Node.js
- Express.js
- REST APIs
- JSON Web Token (JWT)
- bcryptjs
- Cookie Parser
- CORS
- dotenv

### Database
- MongoDB
- Mongoose

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Vite
- npm

## 📁 Project Structure

```text
Expense-Tracker/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── db/
│   │   ├── middlerwares/
│   │   └── routes/
│   │
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (comes with Node.js)
- [MongoDB](https://www.mongodb.com/) (local installation or MongoDB Atlas)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/dhruvdevtech/Expense-Tracker.git
```

Navigate to the project directory:

```bash
cd Expense-Tracker
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory and configure the following environment variables:

```env
PORT=5000
MONGODB_LOCAL_URI=your_mongodb_connection_string
FRONTEND_URL=http://localhost:5173
```

Make sure the MongoDB connection string points to your local MongoDB instance or your MongoDB Atlas database.

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd Expense-Tracker/frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Open the application in your browser at:

```text
http://localhost:5173
```

## 🔑 Environment Variables

The backend requires the following configuration:

| Variable | Description |
|---|---|
| `PORT` | Port on which the backend server runs |
| `MONGODB_LOCAL_URI` | MongoDB connection string |
| `FRONTEND_URL` | Frontend URL allowed by CORS |

**Note:** Keep your `.env` file private. Never upload database credentials, authentication secrets, or other sensitive information to GitHub.

## 📸 Screenshots

### Dashboard
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/e0ff20ca-0666-4d2c-a15c-558d732ad837" />

### Income Management
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/cae80402-6649-4076-9880-b2a6bebdb192" />

### Expense Management
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/6a35d497-bb79-41d2-8cef-2fd6de1fe2d0" />

## 🎯 Project Objective

To provide users with a simple and efficient way to manage their personal finances by tracking income and expenses, monitoring financial activities, and visualizing spending patterns through interactive charts.

## 👨‍💻 Developer

**Dhruv**

- GitHub: [@dhruvdevtech](https://github.com/dhruvdevtech)
- Project Repository: [Expense Tracker](https://github.com/dhruvdevtech/Expense-Tracker)

---

⭐ If you find this project useful, consider giving it a star!
