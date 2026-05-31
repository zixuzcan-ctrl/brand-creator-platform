const express = require('express');
const User = require('../models/User');
const router = express.Router();

// Get creator profile
router.get('/:id', async (req, res) => {
  try {
    const creator = await User.findById(req.params.id).select('-password');
    if (!creator || creator.userType !== 'creator') {
      return res.status(404).json({ message: 'Creator not found' });
    }
    res.json(creator);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update creator profile
router.put('/:id', async (req, res) => {
  try {
    const { name, bio, profileImage, socialMedia, followers } = req.body;
    const creator = await User.findByIdAndUpdate(
      req.params.id,
      { name, bio, profileImage, socialMedia, followers },
      { new: true }
    ).select('-password');
    res.json(creator);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all creators
router.get('/', async (req, res) => {
  try {
    const creators = await User.find({ userType: 'creator' }).select('-password');
    res.json(creators);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
