# trackhiring

## Overview

**trackhiring** is a modern web application designed to help job seekers track and manage their job applications efficiently. Stay organized, monitor your application status, and never miss an opportunity.

**Tagline:** Track applications. Get hired faster.

## Features

- **Smart Application Tracking:** Keep a detailed record of every job you apply to
- **Status Management:** Track applications by status (applied, interview, rejected, etc.)
- **Filtering & Sorting:** Organize by work type, job status, and more
- **Powerful Search:** Find applications instantly with keywords
- **Responsive Design:** Works seamlessly on desktop, tablet, and mobile
- **Secure Authentication:** JWT-based security with session management
- **Real-time Updates:** Instant feedback on all your actions

## Tech Stack

- **Frontend:** React 18, Redux Toolkit, TailwindCSS, React Router v6
- **Backend:** Node.js, Express.js, MongoDB, Mongoose
- **Authentication:** JSON Web Tokens (JWT), Secure Cookies
- **Security:** Helmet, XSS Protection, Rate Limiting, Input Sanitization
- **Documentation:** Swagger API Docs

## Installation

1. Clone your repository:

   ```bash
   git clone <your-repo-url>
   cd <your-repo-folder>
   ```2. Install dependencies: 
   ```bash 
   # Install server dependencies
   cd server
   npm install

   # Install client dependencies
   cd ../client
   npm install
   ```

3. Set up MongoDB:

   - Create a MongoDB database (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

4. Configure environment variables:
   - Create a `.env` file in `server/` based on `server/.env.example`
   - Required:
     - `MONGO_URL`: Your MongoDB connection string
     - `JWT_SECRET`: Strong secret for JWT signing
     - `DEV_MODE`: `development` or `production`
     - `CORS_ORIGINS`: Allowed origins (e.g., `http://localhost:3000,http://localhost:3001`)
     - `SWAGGER_SERVER_URL`: API base URL

5. Start the application:
   ```bash
   # Terminal 1: Backend (from server directory)
   npm run dev

   # Terminal 2: Frontend (from client directory)
   npm start
   ```

6. Access the app:
   - Frontend: http://localhost:3000
   - API Docs: http://localhost:8080/api-doc

## Configuration

- **Database**: Set `MONGO_URL` in `.env`
- **Authentication**: Create strong `JWT_SECRET`
- **CORS**: Add frontend domains to `CORS_ORIGINS`
- **Swagger**: Update `SWAGGER_SERVER_URL` for production

## Usage

1. Create an account or log in
2. Add and manage your job applications
3. Use filters, search, and sorting to stay organized
4. Monitor application statuses

## Tech Stack Details

- **Frontend:** React 18, Redux Toolkit, TailwindCSS, React Router v6, Axios, Notistack
- **Backend:** Node.js ESM, Express.js, MongoDB, Mongoose, JWT, bcryptjs
- **Security:** helmet, xss-clean, express-mongo-sanitize, express-rate-limit
- **Dev Tools:** nodemon, Swagger UI

## Built by

**Author:** Lakshya Khetan  
**Email:** lakshyakhetan00@gmail.com

---

**Made with ❤️ for job seekers everywhere**