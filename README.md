# CodeFolio 🚀

**CodeFolio** is a full-stack developer portfolio builder that allows developers to create, customize, and showcase their professional portfolios.

## ✨ Features

- **User Authentication:** Secure registration and login using JWT.
- **Profile Management:** Add and update personal information, bio, social links, and resume.
- **Project Management:** Add, edit, and delete projects with technology stacks and links.
- **Skills Management:** Organize and showcase technical skills.
- **Multiple Templates:** Choose from Minimalist, Cyberpunk, and Corporate designs.
- **Live Portfolio Preview:** View your portfolio using a public username-based URL.
- **Contact Form:** Allow visitors to contact portfolio owners through email.
- **SEO Support:** Dynamic page titles and meta descriptions.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- React Router
- Axios
- React Hook Form
- React Helmet Async
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Nodemailer

## 📁 Project Structure

```text
CodeFolio/
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routers/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── templates/
│   └── package.json
│
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/programmeratharv/CodeFolio.git
cd CodeFolio
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email_address
EMAIL_PASS=your_email_app_password
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL provided by Vite in your browser.

## 🎨 Available Portfolio Templates

- **Minimalist:** Clean and simple professional design.
- **Cyberpunk:** Modern neon-inspired design.
- **Corporate:** Professional business-style design.

## 🔐 Security

- Password hashing.
- JWT-based authentication.
- Protected portfolio update and delete routes.
- Environment variables for sensitive credentials.
- Git ignore rules for environment files and dependencies.

## 👨‍💻 Author

**Atharv Srivastava**

GitHub: [@programmeratharv](https://github.com/programmeratharv)

---

⭐ If you find CodeFolio interesting, consider giving this repository a star!