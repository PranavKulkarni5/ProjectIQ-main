
# 🚀 ProjectIQ – AI-Powered Project Planning & Task Allocation Tool

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
![React](https://img.shields.io/badge/Frontend-React-blue)
![Node.js](https://img.shields.io/badge/Backend-Node.js-yellow)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen)
![OpenAI API](https://img.shields.io/badge/OpenAI-Integrated-lightgrey)
![Status](https://img.shields.io/badge/Status-Development-orange)
[![GitHub Repo stars](https://img.shields.io/github/stars/Harshwardhan-Kamble/ProjectIQ?style=social)](https://github.com/Harshwardhan-Kamble/ProjectIQ)

---

**ProjectIQ** is a full-stack AI-powered platform that generates intelligent project plans, task breakdowns, and team assignments based on user input. Designed for startups, student teams, and project managers, it uses OpenAI’s GPT-3.5 to streamline project blueprint creation in minutes.

---

## ✨ Features

- 🔐 **User Authentication** – Secure JWT-based sign-up, login, and profile management.
- 🧠 **AI Project Planning** – Generate detailed project roadmaps using OpenAI GPT-3.5.
- 📋 **Smart Task Allocation** – Assign tasks based on team roles, experience, and project needs.
- 📦 **Multi-Step Input Flow** – Seamless, user-friendly modal interface built in React & Tailwind.
- 💾 **Persistent Storage** – MongoDB used to store users and generated project plans.
- 📊 **Structured Output** – AI response includes milestones, risk mitigation, and KPIs.

---

## 🛠️ Tech Stack

**Frontend:**  
- React.js, Vite  
- Tailwind CSS  
- Axios  

**Backend:**  
- Node.js, Express.js  
- JWT for auth, bcrypt for hashing  
- OpenAI API integration  
- MongoDB + Mongoose  

---

## 🔧 Setup Instructions

1. **Clone the repository**  
   ```bash
   git clone https://github.com/Harshwardhan-Kamble/ProjectIQ.git
   cd ProjectIQ
   ```

2. **Install backend dependencies**  
   ```bash
   npm install
   ```

3. **Create a `.env` file in the root directory** and add:
   ```env
   PORT=5000
   JWT_SECRET=your_jwt_secret
   MONGODB_URI=your_mongodb_uri
   OPENAI_API_KEY=your_openai_api_key
   ```

4. **Run the backend server**  
   ```bash
   npm run server
   ```

5. **Install frontend dependencies**  
   ```bash
   cd client
   npm install
   ```

6. **Start the frontend**  
   ```bash
   npm run dev
   ```

---

## 📎 Example Output

The AI returns a structured project plan including:
- 🔹 Timeline & Milestones  
- 🔹 Role-based Task Breakdown  
- 🔹 Resource Requirements  
- 🔹 Risk Mitigation Strategies  
- 🔹 Success Metrics & Communication Plan  

---

## 📂 Folder Structure

```
ProjectIQ/
├── server/                # Backend (Node.js + Express)
│   ├── routes/
│   ├── controllers/
│   └── models/
│
├── client/                # Frontend (React + Vite)
│   ├── components/
│   ├── pages/
│   └── utils/
```

---

## 🌐 Live Demo

> Coming soon...

---

## 📃 License

This project is licensed under the [MIT License](LICENSE).

---

## 🤝 Contributing

Contributions and feedback are welcome!  
Please open an issue or submit a pull request with suggestions or improvements.

---

> Built with ❤️ by [Harshwardhan Kamble](https://github.com/Harshwardhan-Kamble)
```
