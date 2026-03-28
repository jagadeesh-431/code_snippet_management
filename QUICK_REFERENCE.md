# Quick Reference Card

## 🚀 Start the App (3 Steps)

### Terminal 1: Backend
```bash
cd backend
npm run dev
```

### Terminal 2: Frontend
```bash
cd frontend
npm run dev
```

### Terminal 3: MongoDB (if local)
```bash
mongod
```

Then open: **http://localhost:3000**

---

## 🔑 Default Test Account

After registration, use any account created through the app.

**Example:**
- Email: test@example.com
- Password: password123

---

## 📝 Environment Setup

### Backend: `backend/.env`
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/snippet-safe-library
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=7d
```

### Frontend: `frontend/.env`
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🎯 Main Features to Test

| Feature | How to Test |
|---------|------------|
| **Register** | Click "Sign up" → Fill form → Submit |
| **Login** | Click "Login" → Enter credentials → Submit |
| **Create Snippet** | Click "New Snippet" → Fill form → Submit |
| **View Snippets** | Go to Dashboard → See all snippets |
| **Search** | Type in search box → See filtered results |
| **Filter by Category** | Enter category → See filtered results |
| **Filter by Tag** | Enter tag → See filtered results |
| **Copy Code** | Click "Copy" button → Paste anywhere |
| **Add to Favorites** | Click heart icon → Toggle state |
| **Pagination** | Click Previous/Next → Navigate pages |
| **Delete** | Click trash icon → Confirm → Deleted |
| **Logout** | Click "Logout" → Redirected to login |

---

## 🔗 API Endpoints Cheat Sheet

### Authentication
```
POST   /api/auth/register          # Create account
POST   /api/auth/login             # Login
GET    /api/auth/me                # Get current user
```

### Snippets (all require JWT token)
```
POST   /api/snippets               # Create
GET    /api/snippets               # Get all with filters
GET    /api/snippets/search?q=term # Search
GET    /api/snippets/favorites     # Get favorites
PATCH  /api/snippets/:id/favorite  # Toggle favorite
DELETE /api/snippets/:id           # Delete
```

### Query Parameters for GET /api/snippets
```
?page=1              # Page number (default 1)
&limit=10            # Items per page (default 10, max 50)
&category=frontend   # Filter by category
&tag=react          # Filter by tag
&search=hook        # Search in title/tags
```

---

## 📂 Project Structure

```
Myna_Project/
├── README.md                 [Start here!]
├── IMPLEMENTATION_GUIDE.md   [Deep dive]
├── BUILD_COMPLETE.md         [What's built]
├── backend/                  [Node.js API]
│   ├── src/
│   │   ├── controllers/      [Business logic]
│   │   ├── models/           [Database schemas]
│   │   ├── routes/           [API endpoints]
│   │   ├── validators/       [Input validation]
│   │   └── middlewares/      [Request processing]
│   └── README.md
├── frontend/                 [React UI]
│   ├── src/
│   │   ├── components/       [Reusable UI]
│   │   ├── pages/           [Full pages]
│   │   ├── context/         [Global state]
│   │   ├── hooks/           [Custom logic]
│   │   └── utils/           [Helpers]
│   └── README.md
└── setup.ps1 / setup.bat     [Auto setup]
```

---

## ⚠️ Common Issues & Fixes

### "MongoDB connection error"
**Solution:** Start MongoDB
```bash
mongod  # Linux/Mac
# Or start MongoDB service on Windows
```

### "Cannot GET /api/snippets"
**Solution:** Backend not running
```bash
cd backend && npm run dev
```

### "Cannot reach localhost:3000"
**Solution:** Frontend not running
```bash
cd frontend && npm run dev
```

### "401 Unauthorized"
**Solution:** Token expired or missing
- Logout and login again
- Check Authorization header is being sent

### "Snippets not showing"
**Solution:** You're not logged in or filtered wrong
- Make sure you're logged in
- Check filters aren't too restrictive

---

## 🛠️ Useful Commands

### Backend
```bash
cd backend
npm install          # Install dependencies
npm run dev          # Run with nodemon (auto-reload)
npm start            # Run production
```

### Frontend
```bash
cd frontend
npm install          # Install dependencies
npm run dev          # Run dev server
npm run build        # Build for production
npm run preview      # Preview production build
```

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| README.md | Project overview & quick start |
| IMPLEMENTATION_GUIDE.md | Architecture & code walkthrough |
| BUILD_COMPLETE.md | What's been built & verification |
| backend/README.md | Backend API documentation |
| frontend/README.md | Frontend component documentation |
| QUICK_REFERENCE.md | This file! |

---

## 🎓 Key Concepts

| Concept | What It Does |
|---------|------------|
| **JWT Token** | Proves you're logged in (includes user ID) |
| **Context API** | Shares auth state across entire app |
| **React Router** | Navigate between pages |
| **Axios** | Make HTTP requests to backend |
| **Tailwind CSS** | Style components with utility classes |
| **MongoDB** | Stores users & snippets |
| **Express** | Creates API endpoints |
| **Middleware** | Processes requests before they reach controllers |

---

## ✅ Verification Checklist

After starting the app:

- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:3000
- [ ] Can access http://localhost:3000/register
- [ ] Can create an account
- [ ] Can login with new account
- [ ] Can see "New Snippet" button after login
- [ ] Can create a snippet
- [ ] Snippet appears on dashboard
- [ ] Can copy snippet code
- [ ] Can search snippets
- [ ] Can filter by category
- [ ] Can mark as favorite
- [ ] Can delete snippet
- [ ] Can logout

---

## 🚀 Next: Deployment

When ready to deploy:

1. **Backend** → Deploy to Heroku/AWS/Railway
2. **Database** → Use MongoDB Atlas
3. **Frontend** → Deploy to Vercel/Netlify
4. **Update API URL** → frontend/.env with deployed backend URL

---

## 💬 Need Help?

1. Check error messages in browser console
2. Check server logs in terminal
3. Review IMPLEMENTATION_GUIDE.md for architecture
4. Read relevant README files
5. Verify .env files are configured correctly

---

## 📞 Support Resources

- [Express.js Docs](https://expressjs.com/)
- [React Docs](https://react.dev/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite Docs](https://vitejs.dev/)

---

**Print this or bookmark for quick reference! 🎯**
