# Skill-Link MERN Platform - Setup & Installation Guide

## Project Overview
A fully functional MERN (MongoDB, Express, React, Node.js) marketplace platform connecting service seekers with skilled professionals.

---

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

---

## Backend Setup

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Environment Configuration
Create a `.env` file in the `backend` directory:
```
MONGODB_URI=mongodb://localhost:27017/skilllink
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
```

### 3. Start MongoDB
If using local MongoDB:
```bash
mongod
```

### 4. Run Backend Server
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```
Server will run on `http://localhost:5000`

---

## Frontend Setup

### 1. Install Frontend Dependencies
```bash
cd frontend
npm install
```

### 2. Environment Configuration
Create a `.env` file in the `frontend` directory:
```
REACT_APP_API_URL=http://localhost:5000
```

### 3. Run Frontend Development Server
```bash
npm start
```
Frontend will run on `http://localhost:3000`

---

## Project Structure

### Backend
```
backend/
├── models/
│   └── User.js                 # User schema with conditional professional details
├── controllers/
│   └── authController.js       # Authentication logic (register, login)
├── middleware/
│   ├── authMiddleware.js       # JWT verification
│   └── uploadMiddleware.js     # Multer file upload configuration
├── utils/
│   └── generateToken.js        # JWT token generation
├── config/
│   └── database.js             # MongoDB connection setup
├── routes/
│   ├── authRoutes.js          # Auth endpoints
│   └── profileRoutes.js       # Profile endpoints
├── uploads/                    # Uploaded certificate storage
├── server.js                   # Express server setup
└── package.json
```

### Frontend
```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx         # Navigation with search
│   │   ├── ProfessionalCard.jsx # Professional profile card
│   │   ├── Footer.jsx         # Footer component
│   │   └── ProtectedRoute.jsx # Authentication wrapper
│   ├── pages/
│   │   ├── Home.jsx           # Main dashboard
│   │   ├── Register.jsx       # Registration with conditional fields
│   │   ├── Login.jsx          # Login page
│   │   └── ProfessionalDetail.jsx # Protected profile view
│   ├── context/
│   │   └── AuthContext.jsx    # Global auth state management
│   ├── App.jsx                # Main app component
│   ├── index.jsx              # React entry point
│   └── index.css              # Tailwind CSS imports
├── public/
│   └── index.html
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## API Endpoints

### Authentication
| Method | Endpoint | Description | Authentication |
|--------|----------|-------------|-----------------|
| POST | `/api/auth/register` | Register new user/professional | No |
| POST | `/api/auth/login` | Login user | No |

### Profiles
| Method | Endpoint | Description | Authentication |
|--------|----------|-------------|-----------------|
| GET | `/api/profiles` | Get all verified professionals | No |
| GET | `/api/profiles/:id` | Get professional details | Yes (JWT) |

---

## Features

### Backend Features
- ✅ User registration with role-based conditional fields
- ✅ Password hashing using bcrypt
- ✅ JWT-based authentication
- ✅ File upload for certificates (PDF/Images)
- ✅ MongoDB integration with Mongoose
- ✅ CORS and security headers (helmet)
- ✅ Protected routes with middleware

### Frontend Features
- ✅ Responsive design with Tailwind CSS
- ✅ Form validation and error handling
- ✅ Role-based form fields (professional vs end-user)
- ✅ File upload for certificates
- ✅ Authentication context for state management
- ✅ Protected route component
- ✅ Professional search and filtering
- ✅ Category-based filtering
- ✅ Professional detail view (protected)

---

## Key Implementation Details

### 1. Conditional Professional Details Schema
```javascript
// Only required if role === 'professional'
professionalDetails: {
  category: String,      // Required for professionals
  certificateURL: String, // File path for uploads
  isValidated: Boolean,   // Pending admin verification
}
```

### 2. Form-Data Submission
Register endpoint accepts `multipart/form-data` for file uploads:
```javascript
const formData = new FormData();
formData.append('username', username);
formData.append('category', category);
formData.append('certificate', certificateFile);

fetch('/api/auth/register', {
  method: 'POST',
  body: formData // No Content-Type header (browser sets it)
});
```

### 3. Protected Routes
Components wrapped with `<ProtectedRoute>` require valid JWT:
```javascript
<ProtectedRoute>
  <ProfessionalDetail />
</ProtectedRoute>
```

---

## Authentication Flow

1. **Registration**
   - User provides credentials and role
   - If professional: selects category and uploads certificate
   - Backend validates, hashes password with bcrypt
   - Professional account status set to "Pending"
   - JWT token generated and returned

2. **Login**
   - User provides email and password
   - Backend verifies password with bcrypt
   - JWT token generated and returned
   - Token stored in localStorage

3. **Protected Endpoints**
   - Include token in Authorization header: `Bearer <token>`
   - authMiddleware verifies JWT validity
   - Expired tokens redirect to login

---

## File Upload Configuration

- **Supported formats:** PDF, JPEG, PNG
- **Maximum file size:** 5MB
- **Storage location:** `backend/uploads/`
- **Accessible via:** `http://localhost:5000/uploads/{filename}`

---

## Next Steps

1. **Admin Dashboard:** Create admin routes to verify professional certificates
2. **Booking System:** Implement booking and scheduling
3. **Payment Integration:** Add Stripe/PayPal for transactions
4. **Messaging:** Add real-time chat functionality
5. **Reviews & Ratings:** Enable user reviews for professionals
6. **Email Notifications:** Send confirmation and notification emails

---

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- Verify database is accessible

### File Upload Errors
- Check `backend/uploads/` directory exists
- Verify file size is under 5MB
- Ensure file format is PDF or image

### CORS Errors
- Verify frontend and backend URLs match in requests
- Check cors middleware is enabled in server.js
- Clear browser cache

### Authentication Issues
- Verify JWT_SECRET is set in .env
- Check token is included in Authorization header
- Ensure token hasn't expired

---

## Deployment Notes

### Backend (Heroku/AWS)
- Set environment variables in production platform
- Use cloud storage (S3/CloudFront) for file uploads instead of local storage
- Update MONGODB_URI to cloud MongoDB (Atlas)

### Frontend (Vercel/Netlify)
- Update REACT_APP_API_URL to production backend URL
- Build: `npm run build`
- Deploy `build/` folder

---

## License
MIT License - Feel free to use for educational and commercial purposes.
