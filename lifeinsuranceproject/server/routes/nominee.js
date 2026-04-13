const express = require('express');
const router = express.Router();
const Nominee = require('../models/Nominee');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

// @route   POST /api/nominee
// @desc    Register a nominee
router.post('/', protect, upload.single('biometricImage'), async (req, res) => {
  try {
    const { name, relation, email, phone, address } = req.body;
    
    const existingNominee = await Nominee.findOne({ user: req.user.id });
    if (existingNominee) {
      return res.status(400).json({ message: 'Nominee already exists for this user' });
    }

    const imagePath = req.file ? req.file.path.replace(/\\/g, "/") : null;

    const nominee = new Nominee({
      user: req.user.id,
      name, relation, email, phone, address,
      biometricImage: imagePath,
      isVerified: true // Simplified for scope, can add separate OTP if needed
    });

    await nominee.save();
    res.status(201).json({ message: 'Nominee registered successfully', nominee });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   GET /api/nominee
router.get('/', protect, async (req, res) => {
  try {
    const nominee = await Nominee.findOne({ user: req.user.id });
    res.status(200).json(nominee);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
