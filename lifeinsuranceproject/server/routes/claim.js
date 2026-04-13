const express = require('express');
const router = express.Router();
const Claim = require('../models/Claim');
const Nominee = require('../models/Nominee');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Using fields for multiple document uploads
const claimUploads = upload.fields([
  { name: 'deathCertificate', maxCount: 1 },
  { name: 'hospitalBill', maxCount: 1 },
  { name: 'medicalReport', maxCount: 1 },
  { name: 'policyDocument', maxCount: 1 },
  { name: 'nomineeIdProof', maxCount: 1 },
  { name: 'addressProof', maxCount: 1 },
  { name: 'bankProof', maxCount: 1 }
]);

// @route   POST /api/claim
// @desc    Submit a claim (done by logged in user but acting on behalf of deceased, or could be independent. Let's assume the user logging in is the nominee directly or user submitting on someone else's behalf. Wait, if user is deceased, nominee registers an account or logs in)
// For simplicity, any authenticated user can submit a claim by providing Nominee ID and User ID.

router.post('/', protect, claimUploads, async (req, res) => {
  try {
    const { nomineeId, userId, dateOfDeath, hospitalName, claimReason, accountNumber, ifscCode, bankName } = req.body;
    
    // Check if nominee exists and is linked
    const nominee = await Nominee.findOne({ _id: nomineeId, user: userId });
    if (!nominee) {
      return res.status(404).json({ message: 'Valid Nominee not found for this Policyholder' });
    }

    if (!req.files || Object.keys(req.files).length < 7) {
      return res.status(400).json({ message: 'All 7 documents must be uploaded' });
    }

    const extractPath = (fieldName) => req.files[fieldName][0].path.replace(/\\/g, "/");

    const documents = {
      deathCertificate: extractPath('deathCertificate'),
      hospitalBill: extractPath('hospitalBill'),
      medicalReport: extractPath('medicalReport'),
      policyDocument: extractPath('policyDocument'),
      nomineeIdProof: extractPath('nomineeIdProof'),
      addressProof: extractPath('addressProof'),
      bankProof: extractPath('bankProof'),
    };

    const claim = new Claim({
      nominee: nomineeId,
      user: userId,
      dateOfDeath,
      hospitalName,
      claimReason,
      bankDetails: { accountNumber, ifscCode, bankName },
      documents
    });

    await claim.save();
    res.status(201).json({ message: 'Claim submitted successfully', claim });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   GET /api/claim/status/:userId
router.get('/status/:userId', protect, async (req, res) => {
  try {
    const claims = await Claim.find({ user: req.params.userId }).populate('nominee');
    res.status(200).json(claims);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
