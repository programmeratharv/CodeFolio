# CodeFolio 🚀

**CodeFolio** is a full-stack developer portfolio builder that allows developers to create, customize, and showcase their professional portfolios through personalized public URLs.

## ✨ Features

- **User Authentication:** Secure registration and login using JWT.
- **Profile Management:** Add and update personal information, bio, social links, and resume details.
- **Project Management:** Add, edit, and delete projects with technology stacks and links.
- **Skills Management:** Organize and showcase technical skills.
- **Multiple Templates:** Choose from Minimalist, Cyberpunk, and Corporate designs.
- **Public Portfolio:** Share your portfolio using a unique username-based URL.
- **Live Portfolio Preview:** Preview your portfolio with your selected template.
- **Contact Form:** Receive visitor messages directly through email using Resend.
- **SEO Support:** Dynamic page titles and meta descriptions.
- **Pro Badge Logic:** Displays Pro Member and Free Account status based on user subscription status.
- **Custom Domain Simulation:** Allows users to save a custom domain with pending verification status.
- **Demo Showcase Profiles:** Includes three public portfolio examples with different templates.

## 🌐 Live Demo Profiles

Explore the different portfolio templates:

| Name | Role | Template | Live Demo |
|---|---|---|---|
| Alex Morgan | Frontend Developer | Minimalist | [View Portfolio](https://code-folio-neon.vercel.app/demo1) |
| Jordan Lee | Full Stack Developer | Cyberpunk | [View Portfolio](https://code-folio-neon.vercel.app/demo2) |
| Sophia Williams | Software Engineer | Corporate | [View Portfolio](https://code-folio-neon.vercel.app/demo3) |

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- React Router
- Axios
- React Hook Form
- React Helmet Async
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Resend Email API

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

### 1. Clone the Repository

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
EMAIL_USER=your_recipient_email
RESEND_API_KEY=your_resend_api_key
```

**Important:** Keep your API keys, database credentials, and other environment variables private. Never upload your `.env` file to GitHub.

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
- Protected portfolio routes.
- Environment variables for sensitive credentials.
- Git ignore rules for environment files and dependencies.

## 📧 Email Integration

CodeFolio uses the **Resend API** to deliver messages submitted through portfolio contact forms.

Visitors can send messages without directly seeing the portfolio owner's email address. Replies can be directed to the visitor using the configured reply-to address.

## 👨‍💻 Author

**Atharv Srivastava**

- GitHub: [@programmeratharv](https://github.com/programmeratharv)
- Repository: [CodeFolio](https://github.com/programmeratharv/CodeFolio)

---

⭐ If you find CodeFolio interesting, consider giving this repository a star!