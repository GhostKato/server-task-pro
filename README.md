# Team project: Server Task Pro

## Description:

**Server Task Pro** is the back-end server for the Task Pro task management application. It provides a secure `RESTful API` with interactive `Swagger` documentation that handles user authentication, Google OAuth 2.0 login, session management, CRUD operations for boards, columns, and task cards, UI theme customization, avatar uploads, and support email requests.

## Features:

1. **Authentication & Session Management:**
   - Secure user registration and login with `bcrypt` password hashing.
   - Google OAuth 2.0 token verification (`google-auth-library`).
   - Session management stored in `MongoDB` (`2-day` access tokens + `httpOnly`, `Secure`, `SameSite=Strict` cookies).
   - Endpoints:
     - `POST /auth/register` — register a new user account.
     - `POST /auth/login` — authenticate user and create a session.
     - `POST /auth/verify-oauth` — verify Google OAuth token and sign in.
     - `POST /auth/logout` — terminate active session and clear cookies.

2. **Board, Column & Card Management:**
   - Full hierarchical task organization: workspaces (boards) with custom icons and backgrounds, columns, and task cards with priorities (`Low`, `Medium`, `High`, `Without priority`) and deadlines.
   - Cascading deletion of columns and cards when removing parent boards or columns.
   - Endpoints (protected by `authenticate` middleware):
     - `GET /boards` — retrieve all boards belonging to the current user.
     - `POST /boards` — create a new board.
     - `GET /boards/:boardId` — retrieve a specific board along with its columns and cards.
     - `PATCH /boards/:boardId` — update board title, icon, or background.
     - `DELETE /boards/:boardId` — delete a board and all its nested columns and cards.
     - `POST /columns/:boardId` — create a new column inside a board.
     - `PATCH /columns/:columnId` — update column title.
     - `DELETE /columns/:columnId` — delete a column and its cards.
     - `POST /cards/:columnId` — create a new task card inside a column.
     - `PATCH /cards/:cardId` — update card details (title, description, deadline, priority).
     - `PATCH /cards/replace/:cardId` — move a card to a different column.
     - `DELETE /cards/:cardId` — delete a task card.

3. **User Profile & Avatar Uploads:**
   - Multipart file upload handling via `Multer` with automatic routing to `Cloudinary` (`ENABLE_CLOUDINARY=true`) or local `/uploads` directory.
   - Endpoints (protected by `authenticate` middleware):
     - `GET /user/current` — retrieve current user profile along with all boards, columns, and cards.
     - `PATCH /user/profile` — update user profile (`name`, `email`, `password`, and `avatar` image).
     - `PATCH /user/theme` — switch UI theme (`light`, `dark`, `violet`).
     - `DELETE /user/delete-user` — delete user account.

4. **Customer Support & API Documentation:**
   - Automated support email delivery using `Nodemailer` and `Handlebars` HTML templates.
   - Interactive OpenAPI documentation served via `Swagger UI Express` (`/api-docs`) and `ReDoc`.
   - Endpoints:
     - `POST /support/send-message` — send a support inquiry email (protected by `authenticate` middleware).
     - `GET /api-docs` — access interactive Swagger API documentation.

5. **Validation & Security:**
   - Request payload and MongoDB `ObjectId` validation using `Joi` schemas and `isValidId` middleware.
   - Centralized HTTP error handling (`http-errors`) and `CORS` support.

## Architecture:

1. **Database (`MongoDB` & `Mongoose`):**
   - `users` — user profiles (`name`, `email`, hashed `password`, `avatarUrl`, `theme`).
   - `boards` — user workspaces (`title`, `icon`, `background`, `owner`).
   - `columns` — board columns (`title`, `boardId`).
   - `cards` — task cards (`title`, `description`, `deadline`, `priority`, `columnId`).
   - `sessions` — active user sessions (`userId`, `accessToken`, expiration dates).

2. **Cloud & Local Media Storage:**
   - `Cloudinary` integration for cloud avatar hosting with fallback to local static file serving (`/uploads`).

3. **Layered Project Structure:**
   - `routers/` — Express route definitions (`/auth`, `/user`, `/boards`, `/columns`, `/cards`, `/support`).
   - `controllers/` — request parsing, HTTP responses, and template rendering.
   - `services/` — database queries and business logic.
   - `middlewares/` — session authentication, `Joi` body validation, `ObjectId` checks, `Multer` file uploads, `Swagger` docs, and error handlers.
   - `validations/` — `Joi` validation schemas for incoming requests.

## Getting Started:

### Environment Variables (`.env`)

Create a `.env` file in the root directory:

```env
PORT=3000

MONGODB_USER=your_mongodb_user
MONGODB_PASSWORD=your_mongodb_password
MONGODB_URL=your_cluster.mongodb.net
MONGODB_DB=task-pro

ENABLE_CLOUDINARY=true
CLOUD_NAME=your_cloudinary_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret

GOOGLE_OAUTH_CLIENT_ID=your_google_client_id
GOOGLE_OAUTH_SECTRET=your_google_client_secret
GOOGLE_OAUTH_REDIRECT_URI=your_redirect_uri

SMTP_HOST=https://gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
SMTP_FROM=your_email@gmail.com
```

### Installation & Running

```bash
# Install dependencies
npm install

# Run in development mode (with Nodemon)
npm run dev

# Run in production mode
npm start

# Build Swagger documentation
npm run build-docs
```

## Stages of development:

1. **API & Schema Design:**
   - Designed `Mongoose` schemas (`users`, `boards`, `columns`, `cards`, `sessions`) and RESTful API routes.
   - Built middleware for session authentication, `Joi` validation, `ObjectId` verification, `Multer` file uploads, and error handling.

2. **Core Functionality & Integrations:**
   - Implemented authentication flows, Google OAuth 2.0 login, hierarchical board/column/card CRUD operations, and theme switching.
   - Added `Cloudinary` storage handlers for user avatars and `Nodemailer` + `Handlebars` email support.

3. **Documentation, Testing & Deployment:**
   - Documented all endpoints with `Swagger` / `ReDoc`, verified requests via `Postman`, and deployed the server on `Render`.

## Advantages of the server side:

- **Structured Task Hierarchy:** Clean separation and cascading management of boards, columns, and cards.
- **Clean Layered Architecture:** Separation of routes, controllers, services, and validation schemas for easy maintenance.
- **Interactive API Docs:** Built-in `Swagger UI` at `/api-docs` for quick endpoint testing and front-end integration.
- **Security & Flexibility:** `bcrypt` password hashing, Google OAuth support, `Joi` input validation, and switchable `Cloudinary`/local storage.

## Technologies used:

1. **Programming languages:**
   - `JavaScript (ES6+ Modules)`

2. **Frameworks and Libraries:**
   - `Node.js`
   - `Express.js`
   - `Mongoose`
   - `Joi` (schema validation)
   - `Multer` (file uploads)
   - `Nodemailer` & `Handlebars` (email service)
   - `google-auth-library` (Google OAuth 2.0)
   - `bcrypt`, `cookie-parser`, `cors`, `dotenv`, `http-errors`, `swagger-ui-express`

3. **Database & Cloud Storage:**
   - `MongoDB`
   - `Cloudinary`

4. **Development & Deployment:**
   - `Nodemon`, `ESLint` & `Redocly CLI`
   - `Postman`
   - `Git` & `GitHub`
   - `Render`

---

**Server Task Pro** provides a fast, scalable, and secure back-end foundation for task management applications, combining RESTful endpoints with `MongoDB` persistence, `Google OAuth`, `Cloudinary` media management, and `Swagger` documentation.
