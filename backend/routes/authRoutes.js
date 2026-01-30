const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const upload = require('../middleware/uploadMiddleware');

// Register route - handles file upload for professionals
router.post('/register', upload.single('certificate'), register);

// Login route
router.post('/login', login);

module.exports = router;
