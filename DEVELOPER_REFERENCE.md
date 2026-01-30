# Developer Quick Reference

## 🚀 Quick Start Commands

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend (in new terminal)
cd frontend
npm install
npm start
```

## 📝 File Locations Guide

| Feature | File |
|---------|------|
| User Schema | `backend/models/User.js` |
| Register Logic | `backend/controllers/authController.js` |
| File Upload Config | `backend/middleware/uploadMiddleware.js` |
| JWT Verification | `backend/middleware/authMiddleware.js` |
| Token Generator | `backend/utils/generateToken.js` |
| Server Setup | `backend/server.js` |
| Register Form | `frontend/src/pages/Register.jsx` |
| Home Dashboard | `frontend/src/pages/Home.jsx` |
| Navbar Component | `frontend/src/components/Navbar.jsx` |
| Protected Route | `frontend/src/components/ProtectedRoute.jsx` |
| Auth Context | `frontend/src/context/AuthContext.jsx` |

## 🔌 API Quick Reference

### Register Endpoint
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -F "username=john" \
  -F "email=john@example.com" \
  -F "password=password123" \
  -F "role=professional" \
  -F "category=Photography" \
  -F "certificate=@/path/to/file.pdf"
```

### Login Endpoint
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Get Profiles
```bash
curl http://localhost:5000/api/profiles
```

### Get Protected Profile
```bash
curl http://localhost:5000/api/profiles/USER_ID \
  -H "Authorization: Bearer JWT_TOKEN"
```

## 🛠 Common Tasks

### Add a New Endpoint
1. Create route handler in `backend/routes/`
2. Create controller method if needed
3. Add route to server.js
4. Make frontend fetch call

### Modify User Schema
1. Edit `backend/models/User.js`
2. Update any validation logic
3. Restart backend server

### Change Tailwind Colors
1. Edit `frontend/tailwind.config.js`
2. Update theme extends
3. Use new color names in JSX

### Debug Backend
```bash
cd backend
NODE_ENV=development npm run dev
# Check console logs
```

### Debug Frontend
- Open browser DevTools (F12)
- Check Network tab for API calls
- Check Console for errors
- Check Application tab for localStorage

## 🔑 Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/skilllink
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000
```

## 📂 Uploading Files Manually

Files uploaded to `/api/auth/register` are stored in:
```
backend/uploads/
```

Access via:
```
http://localhost:5000/uploads/filename.pdf
```

## 🔄 Authentication Flow Diagram

```
User Registration
    ↓
Fill Form + Select Role
    ↓
If Professional: Upload Certificate
    ↓
Submit FormData to /api/auth/register
    ↓
Backend: Hash Password + Save to MongoDB
    ↓
Generate JWT Token
    ↓
Return Token to Frontend
    ↓
Store in localStorage + AuthContext
    ↓
Redirect to Home
```

## 🎯 Form Validation Rules

### Register Form
- **Username:** Required, max 50 chars
- **Email:** Required, valid format
- **Password:** Required, min 6 chars
- **Category:** Required if Professional
- **Certificate:** Required if Professional, max 5MB

### Login Form
- **Email:** Required, valid format
- **Password:** Required

## 🚨 Common Errors & Solutions

| Error | Solution |
|-------|----------|
| MongoDB connection failed | Ensure MongoDB is running: `mongod` |
| CORS error | Check frontend/backend URLs match |
| File upload error | Check file size < 5MB, format is PDF/Image |
| JWT invalid | Check token not expired, secret matches |
| 404 on /uploads | Ensure uploads directory exists |
| Port already in use | Kill process or change PORT in .env |

## 📊 Database Queries

### Find all professionals
```javascript
const professionals = await User.find({
  role: 'professional',
  'professionalDetails.isValidated': true
});
```

### Find by email
```javascript
const user = await User.findOne({ email: 'user@example.com' });
```

### Update professional status
```javascript
await User.findByIdAndUpdate(userId, {
  'professionalDetails.isValidated': true
});
```

## 🎨 Component Hierarchy

```
App
├── AuthProvider
│   ├── Navbar
│   │   └── Search Form
│   ├── Routes
│   │   ├── Home
│   │   │   ├── Category Filters
│   │   │   └── ProfessionalCard[]
│   │   ├── Register
│   │   ├── Login
│   │   └── ProfessionalDetail (Protected)
│   └── Footer
```

## 🔧 Useful npm Scripts

### Backend
- `npm run dev` - Start with nodemon (auto-reload)
- `npm start` - Start production server

### Frontend
- `npm start` - Start dev server
- `npm run build` - Create production build
- `npm test` - Run tests

## 💾 Saving to Database

### Example: Save Professional
```javascript
const user = new User({
  username: 'john_doe',
  email: 'john@example.com',
  password: hashedPassword,
  role: 'professional',
  professionalDetails: {
    category: 'Photography',
    certificateURL: 'cert-123456.pdf',
    isValidated: false
  }
});

await user.save();
```

## 🎬 Frontend State Management

### Using AuthContext
```javascript
import { useAuth } from '../context/AuthContext';

function MyComponent() {
  const { user, token, login, logout, loading } = useAuth();
  
  if (loading) return <div>Loading...</div>;
  
  return token ? <div>Logged in</div> : <div>Log in</div>;
}
```

## 📱 Responsive Breakpoints (Tailwind)

- `sm` - 640px
- `md` - 768px
- `lg` - 1024px
- `xl` - 1280px
- `2xl` - 1536px

Usage: `hidden md:flex` (hidden on mobile, visible on tablet+)

## 🔐 Security Checklist

- ✅ Passwords hashed with bcrypt
- ✅ JWT tokens with expiration
- ✅ Protected routes require auth
- ✅ CORS configured
- ✅ Helmet security headers
- ✅ File upload validation
- ✅ Input validation on both sides
- ⚠️ TODO: Environment variables never in code

## 📚 Useful Resources

- MongoDB Docs: https://docs.mongodb.com/
- Mongoose: https://mongoosejs.com/
- Express: https://expressjs.com/
- React: https://react.dev/
- Tailwind: https://tailwindcss.com/
- JWT: https://jwt.io/
- Multer: https://github.com/expressjs/multer

---

**Last Updated:** January 30, 2026
