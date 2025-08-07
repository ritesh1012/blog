const express = require('express');
const router = express.Router();
const User = require('../models/User'); // make sure path is correct
const authMiddleware = require('../middleware/auth');

// ✅ Get all users — for /api/users
router.get('/', async (req, res) => {
  try {
    const users = await User.find().select('-password'); // exclude passwords
    res.json({ users });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ Get current user profile — for /api/users/profile
router.get('/profile', authMiddleware, async (req, res) => {
  res.json({ message: 'Profile data', user: req.user });
});
// DELETE user by ID
router.delete('/:id', async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});


module.exports = router;
