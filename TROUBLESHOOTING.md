# Troubleshooting Guide

## 🔍 Common Issues & Solutions

---

## Backend Issues

### Issue: "MongoDB connection refused"
**Error Message:** `MongooseError: connection refused`

**Solutions:**
1. Ensure MongoDB is running
   ```bash
   # Windows - if installed as service
   net start MongoDB
   
   # Or start MongoDB manually
   mongod
   ```

2. Check MONGODB_URI in `.env`
   ```
   MONGODB_URI=mongodb://localhost:27017/skilllink
   ```

3. Verify MongoDB is accessible
   ```bash
   mongo --version
   ```

4. If using MongoDB Atlas (cloud):
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/skilllink
   ```

---

### Issue: "Port 5000 already in use"
**Error Message:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solutions:**
1. Change PORT in `.env`
   ```
   PORT=5001
   ```

2. Kill process using port 5000 (Windows):
   ```bash
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   ```

3. Or use different port in request URLs

---

### Issue: "Cannot find module 'express'"
**Error Message:** `Error: Cannot find module 'express'`

**Solution:**
```bash
cd backend
npm install
```

---

### Issue: File upload not working
**Error Message:** `Error: ENOENT: no such file or directory, open 'backend/uploads'`

**Solutions:**
1. Create uploads directory:
   ```bash
   mkdir backend/uploads
   ```

2. Check multer destination in `uploadMiddleware.js`:
   ```javascript
   destination: (req, file, cb) => {
     cb(null, 'backend/uploads/');
   }
   ```

3. Verify file permissions

---

### Issue: "JWT token expired"
**Error Message:** `Error: jwt expired`

**Solutions:**
1. Increase JWT_EXPIRE in `.env`
   ```
   JWT_EXPIRE=30d
   ```

2. User needs to login again
3. Clear localStorage and login fresh
4. Check server time is synchronized

---

### Issue: "Invalid file type error"
**Error Message:** `Only PDF and Image files (JPEG, PNG) are allowed`

**Solutions:**
1. Upload correct file format (PDF, JPG, JPEG, PNG)
2. Check file MIME type
3. Verify fileFilter in `uploadMiddleware.js`:
   ```javascript
   const allowedMimes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
   ```

---

### Issue: "File too large"
**Error Message:** `File size exceeds limit`

**Solutions:**
1. File must be under 5MB
2. Compress image before upload
3. To increase limit, edit `uploadMiddleware.js`:
   ```javascript
   limits: {
     fileSize: 10 * 1024 * 1024, // 10MB
   }
   ```

---

### Issue: "CORS error"
**Error Message:** `Access to XMLHttpRequest has been blocked by CORS policy`

**Solutions:**
1. Check frontend URL matches backend CORS config in `server.js`
2. Ensure cors middleware is enabled:
   ```javascript
   app.use(cors());
   ```

3. If deploying, update CORS to allow production domain:
   ```javascript
   app.use(cors({
     origin: 'https://yourdomain.com'
   }));
   ```

---

### Issue: "Password not selected in query"
**Error Message:** `Cannot compare password, field is undefined`

**Solutions:**
1. In login route, password field must be explicitly selected:
   ```javascript
   const user = await User.findOne({ email }).select('+password');
   ```

2. Default schema has `select: false` for password field

---

## Frontend Issues

### Issue: "npm start fails"
**Error Message:** `Module not found` or `Cannot find 'react'`

**Solutions:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

---

### Issue: "REACT_APP_API_URL not working"
**Error Message:** `fetch fails to http://undefined/api/...`

**Solutions:**
1. Create `.env` file in frontend root:
   ```
   REACT_APP_API_URL=http://localhost:5000
   ```

2. Restart development server after adding .env
3. Use environment variable in code:
   ```javascript
   const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
   ```

---

### Issue: "Tailwind CSS not styling"
**Error Message:** No styling applied

**Solutions:**
1. Verify tailwind.config.js has correct content paths:
   ```javascript
   content: ["./src/**/*.{js,jsx,ts,tsx}"]
   ```

2. Check index.css has Tailwind directives:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

3. Restart dev server
4. Clear browser cache

---

### Issue: "localhost:3000 not accessible"
**Error Message:** `Connection refused`

**Solutions:**
1. Check if frontend is running:
   ```bash
   npm start
   ```

2. Check firewall isn't blocking port 3000
3. Change port if needed (PORT=3001 npm start)
4. Wait for webpack compilation to complete

---

### Issue: "Form submit returns 404"
**Error Message:** `POST /api/auth/register 404 Not Found`

**Solutions:**
1. Ensure backend is running on port 5000
2. Check API_URL in fetch calls
3. Verify routes are registered in `server.js`:
   ```javascript
   app.use('/api/auth', authRoutes);
   ```

4. Check spelling of endpoint

---

### Issue: "File upload shows "undefined" error"
**Error Message:** `Cannot read property 'file' of undefined`

**Solutions:**
1. Verify multer middleware is used in route:
   ```javascript
   router.post('/register', upload.single('certificate'), register);
   ```

2. Check form has `enctype="multipart/form-data"`
3. In React, use FormData for file upload:
   ```javascript
   const formData = new FormData();
   formData.append('certificate', file);
   fetch(url, { method: 'POST', body: formData });
   ```

---

### Issue: "Protected route shows infinite loading"
**Error Message:** Page stuck on "Loading..."

**Solutions:**
1. Check useAuth hook is properly initialized
2. Verify token is in localStorage after login
3. Check AuthContext provider wraps app:
   ```javascript
   <AuthProvider>
     <App />
   </AuthProvider>
   ```

4. Look for errors in browser console

---

### Issue: "Login button does nothing"
**Error Message:** Button doesn't respond

**Solutions:**
1. Check browser console for errors
2. Verify fetch is calling correct URL
3. Check form validation passes
4. Verify backend is running and accessible
5. Check network tab in DevTools

---

### Issue: "Professional card shows no image/data"
**Error Message:** Card appears blank

**Solutions:**
1. Fetch professionals with `/api/profiles`
2. Check response data in Network tab
3. Verify professional has `isValidated: true`
4. Check component maps data correctly:
   ```javascript
   {professionals.map(prof => (
     <ProfessionalCard key={prof._id} professional={prof} />
   ))}
   ```

---

## Database Issues

### Issue: "Duplicate key error"
**Error Message:** `E11000 duplicate key error collection`

**Solutions:**
1. User email already exists
2. Clear duplicate emails from database:
   ```javascript
   // In MongoDB console
   db.users.deleteMany({ email: "duplicate@example.com" })
   ```

3. Use different email for test

---

### Issue: "Required field missing"
**Error Message:** `ValidationError: path required`

**Solutions:**
1. For professionals, ensure all required fields provided:
   - category (required for professionals)
   - certificateURL (required for professionals)

2. Check if role is set to "professional"

---

### Issue: "Cannot connect to MongoDB Atlas"
**Error Message:** `Error: connect ECONNREFUSED`

**Solutions:**
1. Check MongoDB Atlas connection string format:
   ```
   mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true
   ```

2. Whitelist IP address in Atlas
3. Verify username and password
4. Check firewall isn't blocking connection

---

## Network Issues

### Issue: "Network request hangs"
**Error Message:** Request never completes

**Solutions:**
1. Check backend is running
2. Verify no infinite loops in code
3. Check browser DevTools Network tab
4. Try with smaller payloads
5. Increase request timeout

---

### Issue: "Mixed content error"
**Error Message:** `Mixed Content: The page was loaded over HTTPS but requested an insecure resource`

**Solution:**
Use HTTPS for both frontend and backend, or HTTP for both

---

## Development Tools

### Reset Everything
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install
npm run dev

# Frontend (new terminal)
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

### Clear Browser Cache
- Chrome: Ctrl+Shift+Del
- Firefox: Ctrl+Shift+Del
- Safari: Cmd+Option+E

### Check Backend Logs
```bash
# Terminal running backend
# Look for errors and warnings
```

### Check Frontend Console
- Right-click → Inspect → Console tab
- Look for JavaScript errors and network issues

### Use Postman for API Testing
1. Download Postman
2. Create POST request to http://localhost:5000/api/auth/login
3. Set header: Content-Type: application/json
4. Set body: `{"email":"test@test.com","password":"password"}`
5. Send and check response

---

## Performance Issues

### Issue: "Slow page load"

**Solutions:**
1. Check DevTools Performance tab
2. Optimize images
3. Lazy load components
4. Check database queries
5. Use React DevTools profiler

---

### Issue: "High memory usage"

**Solutions:**
1. Check for memory leaks in useEffect
2. Clean up event listeners
3. Avoid creating objects in render
4. Use React.memo for components

---

## Security Checklist

- [ ] Never commit .env files
- [ ] Change JWT_SECRET in production
- [ ] Use HTTPS in production
- [ ] Validate all inputs
- [ ] Hash passwords (bcrypt)
- [ ] Use secure cookies
- [ ] CORS configured for production domain
- [ ] Environment variables in production platform
- [ ] Remove console.log statements

---

## Getting Help

1. **Check logs:** Console output in both frontend and backend
2. **DevTools:** Browser developer tools (F12)
3. **Error messages:** Read error messages carefully
4. **Code comments:** Check comments in relevant files
5. **GitHub Issues:** Search for similar issues
6. **Stack Overflow:** Search error message

---

## Support Commands

```bash
# Check Node version
node --version

# Check npm version
npm --version

# List npm packages
npm list

# Clear npm cache
npm cache clean --force

# Update packages (careful!)
npm update

# Reinstall everything
rm -rf node_modules package-lock.json
npm install
```

---

**Remember:** Most issues have simple solutions. Read error messages carefully! 🔧
