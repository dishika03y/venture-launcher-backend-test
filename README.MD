# Venture Launcher Backend Test

A small backend API module built with **Node.js** and **Express.js** for managing founders and posts using in-memory data storage.

---

## 🚀 Tech Stack

- Node.js
- Express.js
- In-memory storage (Arrays)

---

## 📁 Project Structure

```bash
venture-launcher-backend-test/
│
├── controller/
│   ├── foundersController.js
│   └── postsController.js
│
├── routes/
│   ├── foundersRoute.js
│   └── postsRoute.js
│
├── utils/
│   └── store.js
│
├── package.json
├── server.js
└── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/dishika03y/venture-launcher-backend-test.git
```

### 2. Navigate into the Project

```bash
cd venture-launcher-backend-test
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Server

#### Development Mode

```bash
npm run dev
```

#### Production Mode

```bash
npm start
```

---

## 🌐 Server

Server runs on:

```bash
http://localhost:3000
```

---

# 📌 API Endpoints

---

## 👤 Founder APIs

### ➕ Create Founder

```http
POST /founders
```

### Request Body

```json
{
  "name": "Dishika",
  "email": "dishika@gmail.com",
  "role": "founder",
  "sectors": ["AI", "Fintech"]
}
```

---

### 📥 Get All Founders

```http
GET /founders
```

---

# 📝 Post APIs

### ➕ Create Post

```http
POST /posts
```

### Request Body

```json
{
  "founderId": "12345",
  "content": "Building the future of AI startups."
}
```

---

### 📥 Get All Posts

```http
GET /posts
```

---

### 🔍 Filter Posts by Founder

```http
GET /posts?founderId=12345
```

---

# ✅ Features

- Founder creation
- Post creation
- Founder validation
- Query parameter filtering
- Proper HTTP status codes
- Modular folder structure
- JSON error handling

---

# 📡 Status Codes Used

| Status Code | Meaning               |
| ----------- | --------------------- |
| 200         | Success               |
| 201         | Resource Created      |
| 400         | Bad Request           |
| 404         | Resource Not Found    |
| 500         | Internal Server Error |

---

# 🧪 Example Error Response

```json
{
  "message": "Founder does not exist"
}
```

---

# 📬 Postman Testing

The APIs were tested using Postman for:

- Founder creation
- Founder retrieval
- Post creation
- Post filtering using query parameters
- Validation and error handling

---

---

# 📸 Postman Screenshots

## ➕ Create Founder

![Create Founder](./screenshots/create-founder.png)

---

## 📥 Get Founders

![Get Founders](./screenshots/get-founders.png)

---

## ➕ Create Post

![Create Post](./screenshots/create-post.png)

---

## 📥 Get Posts

![Get Posts](./screenshots/get-posts.png)

---

## 🔍 Filter Posts by Founder

![Filter Posts](./screenshots/filter-posts.png)

# 👩‍💻 Author

Dishika Yadav
