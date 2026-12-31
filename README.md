# Moodify

Moodify is a mood-based music app. It can scan facial expressions for a mood, find songs tagged with that mood, and let signed-in users add MP3 tracks to the library.

## Features

- Detects **happy**, **sad**, and **surprised** expressions with the webcam.
- Lets you choose a mood manually if you prefer not to use the camera.
- Plays mood-matched songs with their cover art.
- Uploads MP3 tracks and assigns them to a mood.
- Includes account registration and login.

## Tech stack

- **Frontend:** React, Vite, React Router, face-api.js, Sass
- **Backend:** Node.js, Express, MongoDB/Mongoose, Redis, ImageKit

## Project structure

```text
Moodify/
├── Backend/     # Express API
├── Frontend/    # React application
└── README.md
```

## Requirements

- Node.js and npm
- MongoDB
- Redis
- An ImageKit account and private key for song uploads

## Getting started

### 1. Configure the backend

Open a terminal in `Backend/` and create a `.env` file:

```env
MONGO_URI=mongodb://127.0.0.1:27017/moodify
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
# Set this if your Redis instance requires a password.
# REDIS_PASSWORD=your-redis-password
JWT_SECRET=replace-with-a-long-random-secret
IMAGKIT_PRIVATE_KEY=your-imagekit-private-key
```

Install dependencies and start the API:

```bash
npm install
npm run dev
```

The backend listens on `http://localhost:3000`. Keep MongoDB and Redis running before starting it. The ImageKit private key is used for uploaded song files and cover art.

### 2. Start the frontend

Open another terminal in `Frontend/`:

```bash
npm install
npm run dev
```

Open the Vite URL, usually `http://localhost:5173`. The backend CORS configuration expects that origin.

The webcam requires permission and a secure browser context. `localhost` is supported for local development. Face detection model files are included under `Frontend/public/models`.

## Using Moodify

1. Register or log in.
2. Open the home page and allow camera access to scan your expression, or choose a mood manually.
3. Browse and play the songs matching the selected mood.
4. Select **Add a song** to open the upload page.
5. Upload an MP3 with a title and cover image embedded in its metadata, then assign it a mood.

## API

The backend runs at `http://localhost:3000`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Register an account |
| `POST` | `/api/auth/login` | Log in |
| `GET` | `/api/auth/get-me` | Get the current signed-in user |
| `GET` | `/api/auth/logout` | Log out |
| `GET` | `/api/song?mood=happy` | Get songs for a mood |
| `POST` | `/api/song?mood=happy` | Upload a song for a mood |

Song uploads use `multipart/form-data` with the audio file in the `song` field. The mood must be `happy`, `sad`, or `surprised`. The backend reads the track title and cover art from the MP3 metadata.

Example:

```bash
curl -X POST "http://localhost:3000/api/song?mood=happy" \
  -F "song=@./my-song-with-cover.mp3"
```

## Frontend scripts

Run these from `Frontend/`:

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

## Keep credentials private

Do not commit `.env` files, database credentials, JWT secrets, or the ImageKit private key. Use your own local values or configure secrets through your deployment platform.
