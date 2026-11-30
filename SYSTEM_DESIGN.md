# CodeFolio – System Design Document

## 1. Project Overview

CodeFolio is a full-stack developer portfolio builder that allows developers to create, manage, customize, and showcase their professional portfolios.

Users can register, log in, manage their profile information, add projects, organize skills, select portfolio templates, and share their portfolios through unique username-based URLs.

The application provides three portfolio templates:

- Minimalist
- Cyberpunk
- Corporate

## 2. Technology Stack

### Frontend
- React.js
- Vite
- React Router
- Axios
- CSS
- React Helmet Async

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Resend Email API

## 3. System Architecture

CodeFolio follows a client-server architecture.

The frontend handles the user interface, navigation, portfolio editing, and public portfolio display.

The backend handles authentication, API requests, database operations, portfolio management, and contact form submissions.

MongoDB stores user accounts and portfolio information.

### Architecture Flow

```text
          USER
           |
           v
     REACT FRONTEND
           |
           | HTTP Requests (Axios)
           v
     EXPRESS BACKEND
           |
      +----+-----+
      |          |
      v          v
   MongoDB    Resend API
      |
      v
 Portfolio Data
```

## 4. Database Design

CodeFolio uses MongoDB as its database and Mongoose for data modeling.

The application contains two main models:

### 4.1 User Model

The User model stores account and authentication information.

Important information includes:

- User credentials
- Hashed password
- Username
- Portfolio reference

Passwords are hashed before being stored in the database.
**Additional Field**

- `isPro`: Boolean field used to determine whether the account has Pro Member status. Its default value is `false`.

The login API returns the user's Pro status to the frontend, which uses this value to display either the Pro Member badge or Free Account label.

### 4.2 Portfolio Model

The Portfolio model stores the information displayed on a user's public portfolio.

It includes:

**Profile Information**
- Name
- Bio
- Social links
- Resume URL

**Projects**
- Project title
- Description
- Technology stack
- GitHub repository link
- Live project link
- Project screenshot

**Skills**
- Skill name
- Skill category

**Template**
- Selected portfolio template ID

The portfolio information is associated with the corresponding user account.
**Custom Domain Simulation**

The application provides a simulated custom domain settings feature. Users can save a custom domain name, and its status is stored locally as "Pending Verification". This is a demonstration feature and does not perform actual DNS or CNAME verification.

## 5. Authentication and Authorization

CodeFolio uses JSON Web Tokens (JWT) for authentication.

### Registration Flow

1. A new user submits registration details.
2. The backend validates the submitted information.
3. The password is hashed.
4. A portfolio and user account are created.
5. The user account is associated with the portfolio.

### Login Flow

1. The user submits login credentials.
2. The backend verifies the account.
3. The submitted password is compared with the stored password hash.
4. A JWT is generated after successful authentication.
5. The frontend uses the authentication token for protected operations.

### Protected Routes

JWT middleware verifies authentication tokens before allowing access to protected backend operations.

This prevents unauthorized users from modifying protected portfolio information.

## 6. Public Portfolio Routing

One of the main features of CodeFolio is its username-based public portfolio routing.

Each user has a unique username that identifies their portfolio.

Example:

```text
https://your-frontend-domain/username
```

### How It Works

1. A visitor opens a public portfolio URL.
2. React Router reads the username from the URL.
3. The frontend requests portfolio information from the backend.
4. The backend searches for the portfolio associated with that username.
5. MongoDB returns the relevant portfolio information.
6. The frontend displays the portfolio using the selected template.

This approach allows different users to share their portfolios through personalized URLs without creating separate frontend pages for every user.

## 7. Template Selection Architecture

CodeFolio supports three different portfolio templates.

- Minimalist
- Cyberpunk
- Corporate

The selected template is stored in the portfolio data.

The frontend uses a template mapping system to select the appropriate React component.

### Template Mapping

```jsx
const templateComponents = {
    Minimalist: MinimalistTemplate,
    Cyberpunk: CyberpunkTemplate,
    Corporate: CorporateTemplate
}

const SelectedTemplate =
    templateComponents[template] || MinimalistTemplate
```

The selected component receives profile, projects, and skills as properties.

This architecture makes it easier to add new templates without changing the main portfolio rendering logic.

## 8. Contact Form and Email Integration

CodeFolio provides a contact form on public portfolio pages.

Visitors can submit:

- Name
- Email address
- Subject
- Message

### Email Workflow

1. A visitor fills out the contact form.
2. The frontend sends the submitted information to the backend.
3. The backend validates the required fields.
4. The Resend API processes the email request.
5. The message is delivered to the configured recipient email address.

The visitor's email address is configured as the reply-to address, allowing the portfolio owner to respond directly.

The integration keeps the recipient's email address out of the public contact form interface.

## 9. API Communication

The frontend communicates with the backend using Axios.

The backend exposes API routes for different application features.

Main API route groups include:

| Route | Purpose |
|---|---|
| `/api/auth` | User registration and login |
| `/api/portfolios` | Portfolio data operations |
| `/api/contact` | Contact form email submissions |

The frontend sends HTTP requests to the backend and displays the returned information.

## 10. SEO Support

CodeFolio uses React Helmet Async to manage dynamic page metadata.

Public portfolio pages can display dynamic:

- Page titles
- Meta descriptions

These values are generated using the portfolio owner's profile information.

This helps search engines understand the content of individual portfolio pages.

## 11. Security Considerations

CodeFolio implements the following security measures:

- Password hashing before database storage.
- JWT-based authentication.
- Protected backend routes.
- Environment variables for sensitive configuration.
- Git ignore rules to prevent environment files from being uploaded.
- Server-side validation of required contact form fields.

Sensitive credentials such as database connection strings, JWT secrets, and Resend API keys must remain private.

## 12. Deployment Architecture

The application uses separate deployment environments for the frontend and backend.

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas
- Email Service: Resend

The deployed frontend communicates with the backend through its configured API base URL.

MongoDB Atlas stores application data independently of the frontend and backend deployment environments.

## 13. Demo Showcase Profiles

CodeFolio includes three pre-created showcase portfolios to demonstrate the functionality of its dynamic template system.

Each demo profile is stored in MongoDB and can be accessed publicly without requiring authentication.

| Username | Developer | Template |
|---|---|---|
| demo1 | Alex Morgan | Minimalist |
| demo2 | Jordan Lee | Cyberpunk |
| demo3 | Sophia Williams | Corporate |

### Live Demo URLs

- https://code-folio-neon.vercel.app/demo1
- https://code-folio-neon.vercel.app/demo2
- https://code-folio-neon.vercel.app/demo3

These profiles demonstrate how the same portfolio application can display different profile information, projects, skills, and visual layouts using the selected template.

## 14. Conclusion

CodeFolio provides a centralized platform for developers to build and showcase professional portfolios.

Its architecture combines React, Node.js, Express, MongoDB, JWT authentication, and Resend email integration.

The username-based routing system and reusable template architecture make the application flexible and suitable for future improvements.

Future enhancements may include custom domain support, additional portfolio templates, and premium features.