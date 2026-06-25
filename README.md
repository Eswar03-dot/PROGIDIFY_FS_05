# PROGIDIFY_FS_05
# SOCIAL_MEDIA_PLATFORM

## Social Media Platform

A full-stack social media application built using **Node.js, Express.js, MongoDB Atlas, JWT Authentication, HTML, CSS, and JavaScript**. This project allows users to register, log in securely, create posts, like posts, comment on posts, and view a real-time social feed.

---

## 📌 Project Objective

Develop a social media platform that:

* Allows users to create accounts and log in securely
* Enables users to create and share posts
* Allows users to like and comment on posts
* Displays all posts in a home feed
* Stores user and post data permanently using MongoDB Atlas

---

## 🚀 Features

✅ User Registration

✅ User Login Authentication

✅ Secure Password Hashing (bcryptjs)

✅ JWT-Based Authentication

✅ User Profile Information

✅ Create Posts

✅ View Home Feed

✅ Like Posts

✅ Comment on Posts

✅ MongoDB Atlas Integration

✅ Responsive User Interface

---

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas
* Mongoose

### Authentication

* JWT (JSON Web Token)
* bcryptjs

### Development Tools

* VS Code
* Postman
* Git & GitHub

---

## 📂 Project Structure

```text
SOCIAL_MEDIA_PLATFORM/
│
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Post.js
│   │
│   ├── routes/
│   │   ├── auth.js
│   │   └── posts.js
│   │
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── register.html
│   ├── login.html
│   ├── feed.html
│   ├── style.css
│   └── app.js
│
└── README.md
```

---

## ⚙️ Installation & Setup

### Clone Repository

```bash
git clone https://github.com/your-username/SOCIAL_MEDIA_PLATFORM.git
```

### Navigate to Backend

```bash
cd backend
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Run Backend Server

```bash
node server.js
```

Server starts at:

```text
http://localhost:5000
```

### Run Frontend

Navigate to frontend:

```bash
cd frontend
```

Run:

```bash
npx serve .
```

Frontend starts at:

```text
http://localhost:3000
```

---

## 🔥 Application Workflow

### User Registration

1. Open Register Page
2. Enter Username, Email, and Password
3. Click Register
4. User information is stored in MongoDB

### User Login

1. Open Login Page
2. Enter Email and Password
3. JWT token is generated
4. User is redirected to the Feed Page

### Create Post

1. Enter post content
2. Click Create Post
3. Post is stored in MongoDB

### Home Feed

1. All posts are retrieved from MongoDB
2. Newest posts appear first
3. Users can view all available posts

### Like Post

1. Click Like button
2. Like count increases
3. Updated value is stored in MongoDB

### Comment on Post

1. Enter comment text
2. Submit comment
3. Comment is displayed below the post

---

## 🧪 Testing

### Test Cases

| Test Case                | Status   |
| ------------------------ | -------- |
| User Registration        | ✅ Passed |
| User Login               | ✅ Passed |
| Create Post              | ✅ Passed |
| View Feed                | ✅ Passed |
| Like Post                | ✅ Passed |
| Comment Post             | ✅ Passed |
| MongoDB Storage          | ✅ Passed |
| API Testing with Postman | ✅ Passed |

---

## 📈 Future Enhancements

* Profile Picture Upload
* Image Posts
* Video Uploads
* Follow / Unfollow Users
* Notifications System
* Dark Mode
* Real-Time Chat
* Friend Requests
* Search Users Feature

---

## 🎓 Learning Outcomes

Through this project, I gained experience in:

* REST API Development
* User Authentication using JWT
* Password Encryption using bcryptjs
* MongoDB Atlas Integration
* Mongoose Data Modeling
* Frontend and Backend Integration
* CRUD Operations
* API Testing with Postman

---

## 📚 References

* Node.js Documentation
* Express.js Documentation
* MongoDB Atlas Documentation
* Mongoose Documentation
* JWT Documentation

---

## 👨‍💻 Author

**Eswar M**

Prodigy InfoTech – Full Stack Development Internship

Task: PRODIGY_FS_05
