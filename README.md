Chat App

Real-time one-to-one private chat application using MERN and Socket.IO.

Project Summary (10 words)

Real-time private chat app with authentication and live messaging.

Getting Started

Follow these steps to run the project locally.

1. Clone the repository
git clone <your-repository-url>
cd <your-project-folder>

2. Install dependencies

Install packages for both backend and frontend.

cd backend
npm install

cd ../frontend
npm install

3. Environment Variables

Create a .env file in the backend root directory and add:

PORT=5000
MONGO_URI=mongodb+srv://singhkumaraman17:Aman2001@cluster0.jmpzn.mongodb.net/chatapp?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=mysecretkey


⚠️ Important:
The provided MongoDB URI will expire in 2 days.
Please replace it with your own MongoDB connection string after that.

4. Run the Application

npm run dev is used to start both frontend and backend together.

npm run dev

Features

User authentication (Register / Login)

JWT-based protected routes

Real-time private chat using Socket.IO

Typing indicator in chat bubble

Message timestamps

User search

Online / offline user status
