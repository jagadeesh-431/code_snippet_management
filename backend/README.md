# Snippet Safe Library - Backend

Production-oriented Express + MongoDB backend for storing and managing code snippets.

## Features

- JWT authentication (register, login, profile)
- Snippet CRUD (create, list, search, delete)
- Category filter and tag-based filter
- Favorites support
- Pagination support
- MVC architecture with centralized validation and error handling

## Folder Structure

```text
backend/
  src/
    config/
      db.js
    controllers/
      authController.js
      snippetController.js
    middlewares/
      authMiddleware.js
      errorMiddleware.js
      validateRequest.js
    models/
      Snippet.js
      User.js
    routes/
      authRoutes.js
      snippetRoutes.js
    utils/
      apiError.js
      asyncHandler.js
    validators/
      authValidator.js
      snippetValidator.js
    app.js
    server.js
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

PowerShell:
Copy-Item .env.example .env

macOS/Linux:
cp .env.example .env

3. Update `.env` values:

- `MONGO_URI`
- `JWT_SECRET`

4. Run in development:

```bash
npm run dev
```

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (protected)

### Snippets (all protected)

- `POST /api/snippets`
- `GET /api/snippets?page=1&limit=10&category=frontend&tag=react&search=hook`
- `GET /api/snippets/category/:category`
- `GET /api/snippets/search?q=react`
- `GET /api/snippets/favorites`
- `PATCH /api/snippets/:id/favorite`
- `DELETE /api/snippets/:id`
