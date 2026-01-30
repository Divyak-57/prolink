# System Design Document
**Project:** Skill-Link MERN Platform  
**Architecture:** MERN Stack (MongoDB, Express, React, Node)

---

## 1. Frontend Architecture (React.js)

### 1.1 Components & Pages
- **Auth Module:**
  - `Register.jsx`: Multi-step form with conditional logic to show professional-specific fields (Category, File Upload).
  - `Login.jsx`: Standardized form for Email/Password entry.
- **Core Module:**
  - `Navbar.jsx`: Features a dynamic menu (Logo, Search Bar, Auth Buttons).
  - `Home.jsx`: The main landing hub containing the "Main Dashboard."
  - `ProfessionalCard.jsx`: A reusable UI component to display professional snippets (Name, Skill, Rating).
- **Shared Module:**
  - `Footer.jsx`: Contains "Connect with Us" links and social handles.

### 1.2 State Management
- **Context API/Redux:** To manage global user state and authentication status.

---

## 2. Backend Architecture (Node.js & Express)

### 2.1 API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| POST | `/api/auth/register` | Create a new User or Professional |
| POST | `/api/auth/login` | Authenticate user and return JWT |
| GET | `/api/profiles` | Fetch all verified professional profiles |
| GET | `/api/profiles/:id` | Fetch detailed view (Protected) |

### 2.2 Middleware
- `authMiddleware.js`: Validates JWT for protected routes.
- `uploadMiddleware.js`: Handles multipart/form-data for certificate uploads (using Multer).

---

## 3. Database Schema (MongoDB)

### 3.1 User Model
```javascript
{
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'professional'], default: 'user' },
  // Professional Specific Fields
  professionalDetails: {
    category: { type: String, enum: ['Beautician', 'Interior Design', 'Photography', 'Hotel'] },
    certificateURL: { type: String }, // URL from Cloudinary/S3
    isValidated: { type: Boolean, default: false }
  }
}