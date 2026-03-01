# 📸 Mini MERN Image Posting Application

A full-stack MERN application that allows users to upload images with captions and view all posts.
Images are stored securely using **ImageKit**, and post data is managed in **MongoDB**.

This project demonstrates practical implementation of REST APIs, cloud image storage integration, and full-stack architecture.

---

## 🚀 Features

* Upload images with captions
* Store images in ImageKit cloud storage
* Save post metadata in MongoDB
* Fetch and display all posts
* Separate frontend and backend architecture

---

## 🛠 Tech Stack

### Frontend

* React (Vite)

### Backend

* Node.js
* Express.js

### Database

* MongoDB (Mongoose)

### Cloud Storage

* ImageKit

---

## 📂 Project Structure

```
Mini-Backend-Project/
│
├── backend/    → Express API & Database Logic
└── frontend/   → React User Interface
```

---

# ⚙️ Installation & Setup

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/om-shankhpal/Mini-Backend-Project.git
cd Mini-Backend-Project
```

---

## 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the **backend** folder:

```
MONGO_URI=your_mongodb_connection_string
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

Start the backend server:

```bash
node server.js
```

---

## 3️⃣ Frontend Setup

Open a new terminal and run:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on:

```
http://localhost:5173
```

---

## 🎯 Learning Objectives

* REST API development using Express
* MongoDB schema design with Mongoose
* Cloud image upload integration (ImageKit)
* Full-stack project structure and communication
* Environment variable management

---

## 📌 Future Enhancements

* User authentication (JWT)
* Like and comment functionality
* Delete & update posts
* Deployment (Render / Railway / Vercel)
* Production-ready image optimization

---

## 👨‍💻 Author

**Om Shankhpal**
Computer Science Student
