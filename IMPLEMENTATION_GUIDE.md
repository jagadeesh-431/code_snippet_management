# Snippet Safe Library - Implementation Guide

This guide walks through every component of the application with detailed explanations.

## 📚 Table of Contents

1. [Backend Architecture](#backend-architecture)
2. [Frontend Architecture](#frontend-architecture)
3. [Component Breakdown](#component-breakdown)
4. [Data Flow](#data-flow)
5. [Authentication Flow](#authentication-flow)

## Backend Architecture

### MVC Pattern

The backend follows the **Model-View-Controller (MVC)** pattern:

- **Models** (`src/models/`) - Define data structure in MongoDB
- **Controllers** (`src/controllers/`) - Business logic
- **Routes** (`src/routes/`) - API endpoints
- **Middlewares** (`src/middlewares/`) - Request processing
- **Validators** (`src/validators/`) - Input validation

### Folder Breakdown

#### 1. `src/models/User.js`

```javascript
// Defines user data structure
{
  name: String,      // User's full name
  email: String,     // Unique email for login
  password: String,  // Hashed password (never stored as plain text)
  createdAt: Date,   // Auto timestamp
  updatedAt: Date    // Auto timestamp
}
```

**Why this matters**: MongoDB needs to know what fields exist and their types.

#### 2. `src/models/Snippet.js`

```javascript
// Defines snippet data structure
{
  title: String,                    // Snippet name
  code: String,                     // The actual code content
  language: String,                 // Programming language
  category: String,                 // Grouping (e.g., "frontend", "backend")
  tags: [String],                   // Multiple tags for filtering
  description: String,              // Optional explanation
  createdBy: ObjectId (User),       // Who created it (links to User)
  favoritedBy: [ObjectId (User)],   // Users who favorited it
  createdAt: Date,
  updatedAt: Date
}
```

**Indexing Strategy**:
- Text index on `title` and `tags` for fast searching
- Compound index on `category` + `createdBy` for filtered queries
- Index on `createdBy` for user's snippets

#### 3. `src/config/db.js`

```javascript
// Connects the application to MongoDB
const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI)
  // If successful, app can use database
}
```

#### 4. `src/controllers/authController.js`

**Key Functions**:

1. **registerUser**
   - Validates input
   - Checks if email already exists
   - Hashes password with bcryptjs
   - Creates user in database
   - Returns JWT token

2. **loginUser**
   - Finds user by email
   - Compares provided password with hashed password
   - Returns JWT token if match
   - Throws error if no match

3. **getMe**
   - Protected route (requires token)
   - Returns current authenticated user

#### 5. `src/controllers/snippetController.js`

**Key Functions**:

1. **createSnippet**
   - Validates snippet data
   - Associates snippet with authenticated user (createdBy)
   - Saves to database
   - Returns created snippet

2. **getAllSnippets**
   - Supports pagination (page, limit)
   - Filters by category and tag if provided
   - Only returns user's own snippets (security feature)
   - Returns paginated results

3. **getSnippetsByCategory**
   - Filters snippets by specific category
   - User-scoped (only user's snippets)

4. **searchSnippets**
   - Uses MongoDB regex for flexible search
   - Searches in title and tags
   - Returns matching snippets

5. **deleteSnippet**
   - Verifies user owns snippet (prevents deletion of others' snippets)
   - Deletes from database

6. **toggleFavorite**
   - Adds/removes user ID from `favoritedBy` array
   - Allows users to mark snippets as favorites

7. **getFavoriteSnippets**
   - Returns only snippets favorited by current user

#### 6. `src/middlewares/authMiddleware.js`

```javascript
// Protects routes that require authentication
const protect = (req, res, next) => {
  1. Extract token from "Authorization: Bearer TOKEN" header
  2. Verify token signature with JWT_SECRET
  3. If valid, attach user to request: req.user = decodedUser
  4. If invalid, throw error and user gets 401 (Unauthorized)
}
```

#### 7. `src/middlewares/errorMiddleware.js`

```javascript
// Global error handler
const errorHandler = (err, req, res, next) => {
  // Catches errors from anywhere in the app
  // Returns consistent error response to client
  // Hides stack traces in production
}
```

#### 8. `src/validators/`

Uses `express-validator` to validate:
- Email format
- Password length (min 6)
- Required fields
- MongoDB ObjectId format

**Why validation matters**: Prevents bad data from reaching the database.

---

## Frontend Architecture

### Structure

The frontend uses React with these patterns:

- **Components** - Reusable UI pieces
- **Pages** - Full page views (Dashboard, Login, etc.)
- **Hooks** - Custom React hooks for logic
- **Context** - Global state (auth data)
- **Services** - API communication

### Folder Breakdown

#### 1. `src/context/AuthContext.jsx`

```javascript
// Global authentication state
const AuthContext = {
  user: { id, name, email },
  token: "JWT_TOKEN",
  loading: boolean,
  
  login: async (email, password),
  register: async (name, email, password),
  logout: () => {}
}
```

**Why Context API?** Avoids "prop drilling" - passing data through many components.

#### 2. `src/hooks/useAuth.js`

```javascript
// Custom hook to access AuthContext anywhere
const { user, token, login, register, logout } = useAuth()
```

#### 3. `src/utils/api.js`

```javascript
// Axios instance with automatic token attachment
const api = axios.create({
  baseURL: '/api'
})

// Interceptor: Add token to every request
api.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${token}`
  return config
})

// Interceptor: Handle 401 (expired token)
api.interceptors.response.use(
  response => response,
  error => {
    if (error.status === 401) {
      // Token expired, logout user
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
  }
)
```

#### 4. `src/utils/snippetService.js`

```javascript
// API calls organized by feature
export const createSnippet = (data) => api.post('/snippets', data)
export const getAllSnippets = (params) => api.get('/snippets', { params })
export const searchSnippets = (query) => api.get('/snippets/search', { params: { q: query } })
// ... more functions
```

#### 5. `src/pages/LoginPage.jsx`

**Flow**:
1. User enters email & password
2. Click "Login" calls `login()` from AuthContext
3. AuthContext calls `loginUser()` API
4. API returns token & user data
5. Token stored in localStorage
6. User redirected to dashboard

#### 6. `src/pages/RegisterPage.jsx`

**Flow**:
1. User enters name, email, password
2. Frontend validates passwords match
3. Click "Sign Up" calls `register()` from AuthContext
4. Same flow as login
5. User automatically logs in after registration

#### 7. `src/pages/DashboardPage.jsx`

**Flow**:
1. Component mounts
2. Fetch snippets for current user
3. Display in grid/list format
4. User can:
   - Search (filters on frontend + backend)
   - Filter by category (backend)
   - Filter by tag (backend)
   - Mark as favorite (updates in real-time)
   - Delete (removes from UI immediately)
   - Navigate pages (calls API with page param)

#### 8. `src/pages/CreateSnippetPage.jsx`

**Flow**:
1. User fills form with snippet data
2. Validation on form submit
3. Call `createSnippet()` API
4. If successful, redirect to dashboard
5. If error, show error message to user

#### 9. `src/components/SnippetCard.jsx`

**Key Features**:
- Displays snippet with syntax highlighting
- Copy button (uses `navigator.clipboard.writeText()`)
- Favorite button (toggles state)
- Delete button (requires confirmation)
- Shows language badge and category
- Shows tags

#### 10. `src/components/SnippetForm.jsx`

**Features**:
- Title input
- Language dropdown (JavaScript, Python, Java, etc.)
- Category input
- Code textarea with monospace font
- Description textarea
- Tag input with add/remove buttons
- Real-time error display

#### 11. `src/components/FilterBar.jsx`

**Features**:
- Search input (calls backend search API)
- Category filter input
- Tag filter input
- Favorites toggle button
- All filters work independently or combined

#### 12. `src/components/ProtectedRoute.jsx`

```javascript
// Wrapper to protect pages that need authentication
<ProtectedRoute>
  <DashboardPage />
</ProtectedRoute>

// If user not logged in:
// - Show loading
// - Or redirect to login
// If logged in:
// - Show page
```

#### 13. `src/components/Header.jsx`

**Features**:
- Shows user name
- "New Snippet" button
- Logout button
- Navigation links
- Only shows if user is logged in

---

## Component Breakdown

### User Flow Through Components

```
User visits app
  ↓
App.jsx loads
  ↓
AuthProvider wraps entire app
  ↓
AuthContext checks if token exists in localStorage
  ↓
If token exists:
  - User state set from localStorage
  - User can access Dashboard
├→ ProtectedRoute checks token
│  ↓
│  DashboardPage shown
│  ├→ FilterBar for searching
│  ├→ SnippetCard for each snippet
│  ├→ Pagination for navigation
│
If no token:
  - Redirect to LoginPage
  ├→ User enters credentials
  ├→ Calls login() from AuthContext
  ├→ API returns token
  ├→ Token stored in localStorage
  └→ User redirected to Dashboard
```

---

## Data Flow

### Creating a Snippet (End-to-End)

```
Frontend:
1. User fills SnippetForm
   form.values = {
     title: "React Hook",
     code: "const [count, setCount] = useState(0);",
     language: "javascript",
     category: "frontend",
     tags: ["react", "hooks"],
     description: "Example state"
   }

2. User clicks "Create Snippet"
3. Form validation runs
4. API call: POST /api/snippets
   Body: form.values
   Header: Authorization: Bearer TOKEN

Backend:
5. Express receives request
6. authMiddleware checks token
   - Token is valid
   - Sets req.user = decoded user
7. createSnippetValidator validates input
   - All required fields present
   - Format is correct
8. validators/validateRequest middleware checks
   - No validation errors
9. createSnippet controller runs
   - Creates snippet object
   - Sets createdBy: req.user._id
   - Saves to MongoDB
   - Returns created snippet with _id

Frontend:
10. Response received
11. Success message shown
12. Redirect to Dashboard
13. DashboardPage fetches snippets
14. New snippet appears in list
```

### Searching Snippets

```
Frontend:
1. User types in search box
2. SearchTerm state updates
3. displaySnippets filtered locally by searchTerm
4. Also calls API: GET /api/snippets/search?q=searchTerm

Backend:
5. searchSnippets controller runs
6. Searches title and tags with regex (case-insensitive)
7. Filters to only user's snippets
8. Returns matching snippets

Frontend:
9. Results displayed immediately
10. Can also use category + tag filters simultaneously
```

---

## Authentication Flow

### JWT Authentication Process

#### Registration

```
1. User submits: { name, email, password }

2. Backend:
   - Check if email already exists
   - Hash password: bcrypt.hash(password, 10)
   - Create user in MongoDB
   - Generate JWT: jwt.sign({ id: user._id }, JWT_SECRET)
   - Return { token, user }

3. Frontend:
   - Store token in localStorage
   - Store user data in localStorage
   - Update AuthContext state
   - Redirect to dashboard
```

#### Login

```
1. User submits: { email, password }

2. Backend:
   - Find user by email
   - Compare provided password with stored hash
   - If match: generate JWT token
   - If no match: return 401 error

3. Frontend:
   - Store token
   - Redirect to dashboard
```

#### Making Authenticated Request

```
1. Frontend needs to call snippet API

2. Axios interceptor runs:
   - Get token from localStorage
   - Attach to header: Authorization: Bearer TOKEN

3. Backend receives request:
   - authMiddleware extracts token from header
   - Verifies token signature (using JWT_SECRET)
   - If valid: extracts user ID from token
   - Attaches user to request: req.user
   - Passes to controller

4. Controller uses req.user:
   - Get all snippets where createdBy = req.user._id
   - This ensures users only see their own snippets
```

#### Token Expiration

```
1. Backend: JWT set to expire in 7 days
   JWT_EXPIRES_IN=7d

2. After 7 days:
   - Frontend makes API call
   - Token is expired
   - Backend returns 401 error

3. Frontend interceptor catches 401:
   - Remove token from localStorage
   - Remove user from localStorage
   - Redirect to login page
   - User must log in again
```

---

## Request/Response Examples

### Register

```
Request:
POST /api/auth/register
Content-Type: application/json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePass123"
}

Response (201 Created):
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Create Snippet

```
Request:
POST /api/snippets
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
{
  "title": "React Counter",
  "code": "const [count, setCount] = useState(0);",
  "language": "javascript",
  "category": "frontend",
  "tags": ["react", "hooks"],
  "description": "Simple counter component"
}

Response (201 Created):
{
  "success": true,
  "message": "Snippet created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "React Counter",
    "code": "const [count, setCount] = useState(0);",
    "language": "javascript",
    "category": "frontend",
    "tags": ["react", "hooks"],
    "description": "Simple counter component",
    "createdBy": "507f1f77bcf86cd799439011",
    "favoritedBy": [],
    "createdAt": "2024-03-28T10:30:00.000Z",
    "updatedAt": "2024-03-28T10:30:00.000Z"
  }
}
```

### Get Snippets with Filters

```
Request:
GET /api/snippets?page=1&limit=10&category=frontend&tag=react
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

Response (200 OK):
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "title": "React Counter",
      ...
    }
  ],
  "pagination": {
    "total": 42,
    "page": 1,
    "limit": 10,
    "totalPages": 5
  }
}
```

---

## Best Practices Implemented

### Backend

✅ **MVC Architecture** - Separation of concerns  
✅ **Environment Variables** - No hardcoded secrets  
✅ **Input Validation** - Express-validator before database  
✅ **Error Handling** - Centralized error middleware  
✅ **Security** - Password hashing, JWT, CORS, Helmet  
✅ **Database Indexing** - Fast queries  
✅ **User Scoping** - Users only access their data  

### Frontend

✅ **Component Reusability** - Shared components  
✅ **Custom Hooks** - Encapsulated logic  
✅ **Context API** - Global state management  
✅ **API Interceptors** - Automatic token handling  
✅ **Protected Routes** - Auth check before rendering  
✅ **Error Handling** - User-friendly messages  
✅ **Responsive Design** - Works on mobile/desktop  

---

## Running the Application

### Terminal 1 (Backend)

```bash
cd backend
npm run dev
# Server running on http://localhost:5000
```

### Terminal 2 (Frontend)

```bash
cd frontend
npm run dev
# Server running on http://localhost:3000
```

### Terminal 3 (MongoDB - if local)

```bash
mongod
# MongoDB running on localhost:27017
```

---

## Troubleshooting

**Q: Getting "MongoDB connection error"**
A: Ensure MongoDB is running. Check MONGO_URI in .env

**Q: Getting "Token expired" error**
A: This is normal after 7 days. Users need to log in again.

**Q: API returns 401 Unauthorized**
A: Token missing or invalid. Re-login required.

**Q: Snippets not appearing**
A: Check that you're logged in and viewing your own snippets (user-scoped).

---

This is a production-ready application ready to showcase to recruiters! 🚀
