const express = require('express');
const router = express.Router();
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');

// @desc    Get all verified professional profiles
// @route   GET /api/profiles
// @access  Public
router.get('/', async (req, res) => {
  try {
    // Get all professionals with isValidated = true
    const professionals = await User.find({
      role: 'professional',
      'professionalDetails.isValidated': true,
    }).select('-password');

    res.status(200).json({
      success: true,
      data: professionals,
    });
  } catch (error) {
    console.error('Error fetching profiles:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Get professional profile by ID (Protected)
// @route   GET /api/profiles/:id
// @access  Private
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const professional = await User.findById(req.params.id).select('-password');

    if (!professional || professional.role !== 'professional') {
      return res.status(404).json({ message: 'Professional not found' });
    }

    res.status(200).json({
      success: true,
      data: professional,
    });
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
