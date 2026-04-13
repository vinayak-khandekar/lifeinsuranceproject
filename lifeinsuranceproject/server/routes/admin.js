const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Nominee = require('../models/Nominee');
const Claim = require('../models/Claim');
const { protect, admin } = require('../middleware/auth');

// @route   GET /api/admin/dashboard
// @desc    Get counts and stats
router.get('/dashboard', protect, admin, async (req, res) => {
  try {
    const userCount = await User.countDocuments({ role: 'user' });
    const nomineeCount = await Nominee.countDocuments();
    const claimCount = await Claim.countDocuments();
    
    res.status(200).json({ userCount, nomineeCount, claimCount });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   GET /api/admin/claims
// @desc    Get all claims with populated user and nominee
router.get('/claims', protect, admin, async (req, res) => {
  try {
    const claims = await Claim.find().populate('user', 'name email').populate('nominee', 'name relation');
    res.status(200).json(claims);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   PUT /api/admin/claim/:id
// @desc    Update claim status (Approve/Reject)
router.put('/claim/:id', protect, admin, async (req, res) => {
  try {
    const { status, adminRemarks } = req.body;
    
    const claim = await Claim.findById(req.params.id);
    if (!claim) {
      return res.status(404).json({ message: 'Claim not found' });
    }

    claim.status = status || claim.status;
    claim.adminRemarks = adminRemarks || claim.adminRemarks;
    
    await claim.save();
    res.status(200).json({ message: 'Claim updated successfully', claim });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
