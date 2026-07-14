# scla-backend-template

Express + TypeScript server template with a routes / controllers / services / models structure, Mongoose for MongoDB, and Firebase Admin for authentication.

## Project structure

```
src/
├── server.ts
├── config/
│   ├── checkEnv.ts       # validates required env vars on startup
│   └── firebase.ts       # Firebase Admin SDK initialization
├── db/
│   └── mongoose.ts       # MongoDB connection
├── middleware/
│   └── auth.middleware.ts  # verifies Firebase ID tokens
├── routes/
│   ├── index.ts
│   └── user.routes.ts
├── controllers/
│   └── user.controller.ts
├── services/
│   └── user.service.ts
├── models/
│   └── user.model.ts
└── types/
    └── express.d.ts      # adds req.user typing
```

## Getting started

```bash
npm install
cp .env.example .env
```

Fill in `.env`:

- `MONGODB_URI` — your MongoDB connection string
- `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` — from a Firebase service account (Project Settings > Service Accounts > Generate new private key). Copy the `private_key` value from the downloaded JSON as-is, including the `\n` sequences and surrounding quotes.

```bash
npm run dev
```

The server checks required environment variables on startup and exits with a clear error if any are missing.

## Auth

Protected routes use the `requireAuth` middleware, which expects a Firebase ID token in the `Authorization: Bearer <token>` header. On success, the decoded token is available as `req.user`.

`GET /api/users/me` is an example protected route: it verifies the token, then finds or creates a matching MongoDB user document via `findOrCreateUserFromToken`.

## Scripts

| Command         | Description                      |
|-----------------|-----------------------------------|
| `npm run dev`   | Start dev server with hot reload |
| `npm run build` | Compile TypeScript to `dist/`    |
| `npm start`     | Run compiled production server   |
