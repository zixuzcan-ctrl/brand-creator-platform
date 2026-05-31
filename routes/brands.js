const express = require('express');
const User = require('../models/User');
const Product = require('../models/Product');
const router = express.Router();

// Get brand profile
router.get('/:id', async (req, res) => {
  try {
    const brand = await User.findById(req.params.id).select('-password');
    if (!brand || brand.userType !== 'brand') {
      return res.status(404).json({ message: 'Brand not found' });
    }
    res.json(brand);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update brand profile
router.put('/:id', async (req, res) => {
  try {
    const { name, bio, profileImage, socialMedia } = req.body;
    const brand = await User.findByIdAndUpdate(
      req.params.id,
      { name, bio, profileImage, socialMedia },
      { new: true }
    ).select('-password');
    res.json(brand);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all brands
router.get('/', async (req, res) => {
  try {
    const brands = await User.find({ userType: 'brand' }).select('-password');
    res.json(brands);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
