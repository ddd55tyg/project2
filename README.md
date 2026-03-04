# 📰 News REST API

A full REST API built with Node.js, Express, and MongoDB.

---

## 🚀 Tech Stack

- **Node.js** & **Express** — server & routing
- **MongoDB** & **Mongoose** — database
- **JWT** — authentication
- **Bcrypt** — password hashing
- **Joi** — input validation
- **Postman** — API testing

---

## 📌 Features

- User registration & login
- Password hashing with Bcrypt
- Protected routes using JWT middleware
- Input validation with Joi
- Full CRUD for news articles

---

## 🔗 API Endpoints

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/users/signup/:id` | Register a new user |
| POST | `/users/signin` | Login & get token |

### News
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/news` | Get all news |
| GET | `/news/usernews` | Get logged-in user's news |
| POST | `/news` | Add a new article |
| PUT | `/news` | Update an article |
| DELETE | `/news` | Delete an article |

> 🔒 All news endpoints require a JWT token in the request header as `token`

---

## ⚙️ Installation

```bash
# Clone the repo
git clone https://github.com/ddd55tyg/project2

# Install dependencies
cd project2
npm install

# Run the server
node app.js
```

---

## 🌍 Environment Variables

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 3000) |
| `MONGO_URI` | MongoDB connection string |

---

## 👩‍💻 Author

Made with ❤️ by **ddd55tyg**
