const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Otp = require('../models/Otp');
const { sendOTP } = require('../utils/email');
const upload = require('../middleware/upload');

const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// Password Validator
const validatePassword = (password) => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
  return regex.test(password);
};

// @route   POST /api/auth/register
// @desc    Register a user
router.post('/register', upload.single('biometricImage'), async (req, res) => {
  try {
    const { name, email, phone, address, password } = req.body;
    
    if (!validatePassword(password)) {
      return res.status(400).json({ message: 'Password does not meet requirements' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const imagePath = req.file ? req.file.path.replace(/\\/g, "/") : null;

    const user = new User({
      name, email, phone, address, 
      password: hashedPassword,
      biometricImage: imagePath
    });

    await user.save();
    
    // Auto-generate OTP after registration
    const otpCode = generateOTP();
    await Otp.create({ email, otp: otpCode });
    await sendOTP(email, otpCode);

    res.status(201).json({ message: 'User registered successfully. OTP sent to email', userId: user._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   POST /api/auth/verify-otp
router.post('/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body;
    const otpRecord = await Otp.findOne({ email, otp });
    
    if (!otpRecord) return res.status(400).json({ message: 'Invalid or expired OTP' });
    
    await User.findOneAndUpdate({ email }, { isVerified: true });
    await Otp.deleteOne({ _id: otpRecord._id });
    
    res.status(200).json({ message: 'Email verified successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (!user.isVerified) return res.status(403).json({ message: 'Please verify your email first' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user._id, role: user.role, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(200).json({
      message: 'Logged in successfully',
      token,
      user: { id: user._id, name: user.name, role: user.role, email: user.email }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
