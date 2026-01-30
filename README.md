# Skill-Link MERN Platform

A modern marketplace platform connecting service seekers with skilled professionals using the MERN stack.

## Quick Start

### Prerequisites
- Node.js v14+
- MongoDB
- npm or yarn

### Installation

#### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

#### Frontend
```bash
cd frontend
npm install
npm start
```

Access the app at `http://localhost:3000`

## Features

- **User Authentication**
  - Secure registration and login
  - Role-based access (End-User/Professional)
  - JWT-based session management

- **Professional Onboarding**
  - Category selection
  - Skill validation certificate upload
  - Admin verification workflow

- **Discovery & Search**
  - Global professional search
  - Category-based filtering
  - Dynamic professional dashboard

- **Protected Features**
  - Detailed professional profiles (authenticated users only)
  - Certificate viewing
  - Contact information access

## Tech Stack

- **Frontend:** React 18, React Router, Tailwind CSS, Context API
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Authentication:** JWT, bcrypt
- **File Upload:** Multer
- **Security:** Helmet, CORS

## Project Structure

```
prolink/
├── backend/
│   ├── models/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── utils/
│   ├── config/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── App.jsx
│   └── public/
├── SETUP_GUIDE.md
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Professionals
- `GET /api/profiles` - Get all verified professionals
- `GET /api/profiles/:id` - Get professional details (protected)

## Database Schema

### User Model
```javascript
{
  username: String,
  email: String (unique),
  password: String (hashed),
  role: 'user' | 'professional',
  professionalDetails: {
    category: String,
    certificateURL: String,
    isValidated: Boolean
  }
}
```

## Key Features Implementation

### 1. Conditional Professional Fields
Professional-specific fields (category, certificate) only show when "Professional" role is selected in the registration form.

### 2. File Upload with Multer
Register endpoint accepts PDF and image uploads, storing them in `backend/uploads/` with unique filenames.

### 3. Password Security
Passwords are hashed using bcrypt (10 salt rounds) before storage in MongoDB.

### 4. JWT Authentication
- Tokens valid for 7 days
- Protected routes require Authorization header with Bearer token
- Expired tokens redirect to login

### 5. Responsive Design
Tailwind CSS ensures mobile-first, responsive UI across all components.

## Development

### Backend Development
```bash
cd backend
npm run dev
```

### Frontend Development
```bash
cd frontend
npm start
```

### Format Code
```bash
npm run format
```

## Testing

### Register as Professional
1. Navigate to `/register`
2. Select "Professional" role
3. Select category and upload PDF/Image
4. Submit form
5. Professional account status: Pending (until admin verification)

### Search & Filter
1. Use search bar to find professionals by name/email/category
2. Click category buttons to filter
3. Click "View Full Profile" to see details (requires login)

## Environment Variables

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

## Deployment

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed deployment instructions.

## Future Enhancements

- [ ] Admin dashboard for certificate verification
- [ ] Booking system with scheduling
- [ ] Payment integration (Stripe/PayPal)
- [ ] Real-time messaging
- [ ] User reviews and ratings
- [ ] Email notifications
- [ ] Social login (Google/GitHub)

## License

MIT License

## Support

For issues and questions, please open an issue in the repository.
