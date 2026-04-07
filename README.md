# 🎵 Music Streaming Backend API

A RESTful backend for a music streaming platform built with **Node.js**, **Express**, **MongoDB**, and **ImageKit**. It supports two roles — **Artists** who upload music and manage albums, and **Users** who browse and listen.

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (via Mongoose)
- **Authentication:** JWT (stored in HTTP-only cookies)
- **Password Hashing:** bcryptjs
- **File Upload:** Multer (in-memory storage)
- **Media Storage:** ImageKit
- **File Parsing:** cookie-parser

---

## Project Structure

```
├── app.js                  # Express app setup and route registration
├── db.js                   # MongoDB connection
├── models/
│   ├── user.model.js       # User schema (username, email, password, role)
│   ├── music.model.js      # Music schema (uri, title, artist)
│   └── album.model.js      # Album schema (title, musics[], artist)
├── controllers/
│   ├── auth.controller.js  # Register, login, logout logic
│   └── music.controller.js # Music/album CRUD logic
├── routes/
│   ├── auth.routes.js      # Auth endpoints
│   └── music.routes.js     # Music/album endpoints
├── middlewares/
│   └── auth.middleware.js  # JWT auth guards for artist and user roles
└── services/
    └── storage.services.js # ImageKit file upload service
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB instance (local or Atlas)
- ImageKit account

### Installation

```bash
git clone <your-repo-url>
cd <project-folder>
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
IMAGE_KIT_PRIVATEKEY=your_imagekit_private_key
PORT=3000
```

### Running the Server

```bash
node app.js
```

The server will start and connect to MongoDB. All routes are available at `http://localhost:3000`.

---

## API Reference

### Auth Routes — `/api/auth`

| Method | Endpoint    | Description              | Access |
|--------|-------------|--------------------------|--------|
| POST   | `/register` | Register a new user      | Public |
| POST   | `/login`    | Log in and receive token | Public |
| POST   | `/logout`   | Clear auth cookie        | Public |

#### Register — `POST /api/auth/register`

**Request Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "secret123",
  "role": "user"
}
```
`role` can be `"user"` (default) or `"artist"`.

**Response:**
```json
{
  "message": "user regis.. successfully",
  "user": { "id": "...", "username": "john_doe", "email": "john@example.com", "role": "user" }
}
```

#### Login — `POST /api/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```
Sets a `token` cookie on success.

---

### Music Routes — `/api/music`

| Method | Endpoint             | Description                      | Access  |
|--------|----------------------|----------------------------------|---------|
| POST   | `/upload`            | Upload a music track             | Artist  |
| POST   | `/album`             | Create a new album               | Artist  |
| GET    | `/`                  | Get all music tracks             | User    |
| GET    | `/albums`            | Get all albums (title + artist)  | User    |
| GET    | `/albums/:albumId`   | Get a specific album with tracks | User    |

#### Upload Music — `POST /api/music/upload`

Send as `multipart/form-data`:

| Field   | Type   | Description              |
|---------|--------|--------------------------|
| `title` | String | Title of the track       |
| `music` | File   | Audio file to upload     |

The file is uploaded to ImageKit under the `complete_backend/music` folder.

#### Create Album — `POST /api/music/album`

**Request Body:**
```json
{
  "title": "My Album",
  "musics": ["music_id_1", "music_id_2"]
}
```
`musics` is an array of existing Music document IDs.

---

## Authentication & Authorization

Authentication uses **JWT tokens stored in HTTP-only cookies**. Two middleware guards are provided:

- **`authartist`** — Requires a valid token with `role: "artist"`. Used for upload and album creation.
- **`authUser`** — Requires a valid token with `role: "user"`. Used for all read/browse endpoints.

---

## Data Models

### User
| Field      | Type   | Notes                         |
|------------|--------|-------------------------------|
| `username` | String | Required, unique              |
| `email`    | String | Required, unique              |
| `password` | String | Stored as bcrypt hash         |
| `role`     | String | `"user"` or `"artist"`        |

### Music
| Field    | Type     | Notes                               |
|----------|----------|-------------------------------------|
| `uri`    | String   | ImageKit URL of the uploaded file   |
| `title`  | String   | Track title                         |
| `artist` | ObjectId | Reference to the `user` collection  |

### Album
| Field    | Type       | Notes                                  |
|----------|------------|----------------------------------------|
| `title`  | String     | Album title                            |
| `musics` | ObjectId[] | Array of references to `music` records |
| `artist` | ObjectId   | Reference to the `user` collection     |

---

## Notes & Known Issues

- **`storage.services.js`** has a duplicate/incorrect import (`imagekit` is imported twice; only the `default` import is used). Remove the second line to avoid runtime issues.
- **`music.model.js`** defines `artist` as a `String` type but references the `user` collection — this should be `mongoose.Schema.Types.ObjectId` for proper population to work.
- **`authUser` middleware** is missing a `return` before `res.status(401)` in the no-token branch, which can cause a "headers already sent" error. Add `return` before that response.
- JWT tokens have no expiry set. Consider adding `{ expiresIn: '7d' }` to `jwt.sign()` for better security.
