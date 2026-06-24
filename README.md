# Zomato

A full-stack food video sharing app inspired by short-form reels. Users can register, log in, browse food videos, like items, save favorites, and visit food partner profiles. Food partners can register, log in, and upload food videos with names and descriptions.

## Tech Stack

**Frontend**

- React 19
- Vite
- React Router
- Axios
- CSS stylesheets in `FrontEnd/src/styles`

**Backend**

- Node.js
- Express
- MongoDB with Mongoose
- JWT authentication
- Cookie-based sessions
- ImageKit video upload service

## Project Structure

```text
Zomato/
|-- BackEnd/
|   |-- server.js
|   |-- package.json
|   `-- src/
|       |-- app.js
|       |-- controller/
|       |-- database/
|       |-- middleware/
|       |-- models/
|       |-- routes/
|       `-- services/
|-- FrontEnd/
|   |-- package.json
|   |-- vite.config.js
|   `-- src/
|       |-- components/
|       |-- pages/
|       |-- routes/
|       `-- styles/
`-- vdeos/
```

## Features

- User registration, login, and logout
- Food partner registration, login, and logout
- Protected user and food partner API routes
- Vertical food video feed
- Auto-play/pause videos in the reel feed
- Like and save food videos
- Saved food page
- Food partner profile pages
- Food partner video upload flow

## Prerequisites

- Node.js
- npm
- MongoDB connection string
- ImageKit account for video uploads

## Environment Variables

Create a `.env` file inside `BackEnd/`:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

## Installation

Install backend dependencies:

```bash
cd BackEnd
npm install
```

Install frontend dependencies:

```bash
cd ../FrontEnd
npm install
```

## Running the App

Start the backend:

```bash
cd BackEnd
npm start
```

Start the frontend in a second terminal:

```bash
cd FrontEnd
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

The backend currently starts from `BackEnd/server.js`.

## API Routes

### Auth

```text
POST /api/auth/user/register
POST /api/auth/user/login
GET  /api/auth/user/logout

POST /api/auth/food-partner/register
POST /api/auth/food-partner/login
GET  /api/auth/food-partner/logout
```

### Food

```text
POST /api/food        Create a food video post
GET  /api/food        Get food video posts
POST /api/food/like   Like or unlike a food video
POST /api/food/save   Save or unsave a food video
GET  /api/food/save   Get saved food videos
```

### Food Partner

```text
GET /api/food-partner/:id
```

## Frontend Routes

```text
/                         Home feed
/register                 Choose registration type
/user/register            User registration
/user/login               User login
/food-partner/register    Food partner registration
/food-partner/login       Food partner login
/saved                    Saved food videos
/create-food              Create food video
/food-partner/:id         Food partner profile
```

## Development Notes

- `BackEnd/server.js` currently listens on port `5600`, while the frontend API calls point to `http://localhost:3000`. Update either the backend port or the frontend API URLs so they match before running the full app.
- The backend source imports `cors`, `multer`, `imagekit`, and `uuid`. If they are not already installed locally, add them in `BackEnd/` with:

```bash
npm install cors multer imagekit uuid
```

- The backend package is marked as `"type": "module"`, but several backend files use CommonJS syntax. Keep the module style consistent if you run into startup issues.

## Available Scripts

Backend:

```bash
npm start
```

Frontend:

```bash
npm run dev
npm run build
npm run lint
npm run preview
```
