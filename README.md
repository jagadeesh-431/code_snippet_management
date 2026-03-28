# Snippet Safe Library - Complete MERN Application

A production-grade full-stack application for storing, categorizing, searching, and reusing code snippets with authentication, favorites, pagination, and syntax highlighting.

## 🎯 Overview

**Snippet Safe Library** is a comprehensive MERN application that helps developers manage their code snippets efficiently. Users can create accounts, store snippets with metadata, search/filter by categories and tags, mark favorites, and view code with syntax highlighting.

### Key Features

✅ **User Authentication** - JWT-based register/login system  
✅ **Snippet Management** - Create, read, update, delete snippets  
✅ **Advanced Search** - Search by title and tags  
✅ **Filtering** - Filter by category and individual tags  
✅ **Favorites** - Mark snippets as favorites  
✅ **Pagination** - Navigate through snippet collections  
✅ **Syntax Highlighting** - Display code with language-specific highlighting  
✅ **Copy to Clipboard** - One-click copy functionality  
✅ **Responsive Design** - Works on desktop and mobile devices  

## 📁 Project Structure

```
Myna_Project/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── snippetController.js
│   │   ├── middlewares/
│   │   │   ├── authMiddleware.js
│   │   │   ├── errorMiddleware.js
│   │   │   └── validateRequest.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Snippet.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── snippetRoutes.js
│   │   ├── utils/
│   │   │   ├── apiError.js
│   │   │   └── asyncHandler.js
│   │   ├── validators/
│   │   │   ├── authValidator.js
│   │   │   └── snippetValidator.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── SnippetCard.jsx
│   │   │   ├── SnippetForm.jsx
│   │   │   ├── FilterBar.jsx
│   │   │   └── Pagination.jsx
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   └── CreateSnippetPage.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   └── useSnippetForm.js
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── snippetService.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── .gitignore
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── README.md
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**

```bash
cd backend
```

2. **Install dependencies:**

```bash
npm install
```

3. **Create environment file:**

```bash
Copy-Item .env.example .env  # PowerShell
cp .env.example .env         # macOS/Linux
```

4. **Configure .env file:**

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/snippet-safe-library
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
```

5. **Start backend server:**

```bash
npm run dev
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory (in a new terminal):**

```bash
cd frontend
```

2. **Install dependencies:**

```bash
npm install
```

3. **Start development server:**

```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## 🔑 Key Technologies

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **Helmet** - Security headers
- **Morgan** - HTTP logging

### Frontend

- **React 19** - UI library
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first CSS
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Syntax Highlighter** - Code display
- **React Icons** - Icon library

## 🔐 API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | ❌ |
| POST | `/api/auth/login` | Login user | ❌ |
| GET | `/api/auth/me` | Get current user | ✅ |

### Snippets

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/snippets` | Create snippet | ✅ |
| GET | `/api/snippets` | Get all snippets with pagination | ✅ |
| GET | `/api/snippets?page=1&limit=10&category=frontend&tag=react&search=hook` | Get snippets with filters | ✅ |
| GET | `/api/snippets/category/:category` | Get snippets by category | ✅ |
| GET | `/api/snippets/search?q=query` | Search snippets by title/tags | ✅ |
| GET | `/api/snippets/favorites` | Get favorite snippets | ✅ |
| PATCH | `/api/snippets/:id/favorite` | Toggle favorite | ✅ |
| DELETE | `/api/snippets/:id` | Delete snippet | ✅ |

## 🎯 Usage Examples

### 1. Register User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### 2. Login User

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### 3. Create Snippet

```bash
curl -X POST http://localhost:5000/api/snippets \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "React Hook Example",
    "code": "const [count, setCount] = useState(0);",
    "language": "javascript",
    "category": "frontend",
    "tags": ["react", "hooks", "state"],
    "description": "useState hook for managing state"
  }'
```

### 4. Get All Snippets with Pagination

```bash
curl -X GET "http://localhost:5000/api/snippets?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 5. Search Snippets

```bash
curl -X GET "http://localhost:5000/api/snippets/search?q=react" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 🧪 Testing the Application

### Scenario: Complete User Journey

1. **Register a new account**
   - Go to `http://localhost:3000/register`
   - Fill in name, email, password
   - Click "Sign Up"

2. **Login**
   - Go to `http://localhost:3000/login`
   - Enter email and password
   - Click "Login"

3. **Create a snippet**
   - Click "New Snippet" in header
   - Fill in:
     - Title: "React Counter Component"
     - Language: JavaScript
     - Category: frontend
     - Code: `const [count, setCount] = useState(0);`
     - Tags: react, hooks, state
     - Description: "Example useState hook"
   - Click "Create Snippet"

4. **View snippets**
   - Back to dashboard (home page)
   - See your snippet displayed as a card
   - Code shows with syntax highlighting

5. **Search/Filter**
   - Use search box in filter panel
   - Filter by category (e.g., "frontend")
   - Filter by tag (e.g., "react")

6. **Favorite snippets**
   - Click heart icon on snippet card
   - View favorites by clicking "❤️ Showing Favorites"

7. **Copy snippet**
   - Click "Copy" button
   - Button shows "Copied!" feedback
   - Code is in clipboard ready to paste

8. **Delete snippet**
   - Click delete (trash icon) button
   - Confirm deletion
   - Snippet removed from dashboard

## 📊 Database Schema

### User Collection

```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Snippet Collection

```javascript
{
  _id: ObjectId,
  title: String,
  code: String,
  language: String,
  category: String,
  tags: [String],
  description: String,
  createdBy: ObjectId (ref: User),
  favoritedBy: [ObjectId] (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔒 Security Features

- ✅ JWT authentication for all protected routes
- ✅ Password hashing with bcryptjs (10 salt rounds)
- ✅ Input validation with express-validator
- ✅ Helmet.js for security headers
- ✅ CORS configured
- ✅ Error handling with centralized middleware
- ✅ User-scoped data (users only access their own snippets)

## 📈 Performance Features

- ✅ MongoDB indexing on frequently queried fields
- ✅ Pagination support (max 50 items per page)
- ✅ API response compression
- ✅ Lazy loading on frontend
- ✅ Efficient component re-rendering with React hooks
- ✅ Request/response caching strategies

## 🚢 Production Deployment

### Backend Deployment (Heroku Example)

1. Set environment variables on Heroku
2. Push to Heroku git
3. Database: Use MongoDB Atlas

### Frontend Deployment (Vercel Example)

1. Run `npm run build`
2. Deploy `dist/` folder to Vercel
3. Update API URL in environment variables

## 📝 Environment Variables

### Backend (.env)

```env
PORT=5000
MONGO_URI=mongodb://user:password@host:port/database
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
NODE_ENV=production
```

### Frontend (.env)

```env
VITE_API_URL=https://api.example.com/api
```

## 🐛 Troubleshooting

### Backend issues

**MongoDB connection error:**
- Ensure MongoDB is running: `mongod`
- Verify MONGO_URI is correct
- Check firewall settings

**JWT errors:**
- Regenerate JWT_SECRET
- Clear localStorage on frontend and re-login

### Frontend issues

**API 404 errors:**
- Ensure backend is running on port 5000
- Check vite.config.js proxy settings
- Verify API endpoints match backend routes

**Styling not loading:**
- Clear browser cache
- Restart Vite dev server
- Verify Tailwind config file

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [JWT Guide](https://jwt.io/introduction)

## 🎓 Learning Outcomes

By building this project, you'll learn:

1. **Backend Development**
   - RESTful API design
   - Database schema modeling
   - User authentication & authorization
   - Input validation & error handling
   - Middleware patterns

2. **Frontend Development**
   - React hooks and functional components
   - Context API for state management
   - Client-side routing
   - Form handling and validation
   - API integration with Axios
   - Responsive design with Tailwind CSS

3. **Full Stack Concepts**
   - MERN architecture
   - JWT authentication flow
   - User-scoped data isolation
   - Database indexing & querying
   - Error handling across layers

## 💡 Future Enhancements

- [ ] User profiles and preferences
- [ ] Snippet sharing & collaboration
- [ ] Code execution/testing capability
- [ ] Dark mode toggle
- [ ] Snippet versioning
- [ ] Export/import functionality
- [ ] Comments on snippets
- [ ] Rating system
- [ ] Advanced analytics
- [ ] Mobile app (React Native)

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a portfolio project to demonstrate full-stack MERN development skills.

---

**Ready to showcase this project to recruiters!** 🚀
