const mongoose = require('mongoose');

const ClaimSchema = new mongoose.Schema({
  nominee: { type: mongoose.Schema.Types.ObjectId, ref: 'Nominee', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  dateOfDeath: { type: Date, required: true },
  hospitalName: { type: String, required: true },
  claimReason: { type: String, required: true },
  bankDetails: {
    accountNumber: { type: String, required: true },
    ifscCode: { type: String, required: true },
    bankName: { type: String, required: true }
  },
  documents: {
    deathCertificate: { type: String, required: true },
    hospitalBill: { type: String, required: true },
    medicalReport: { type: String, required: true },
    policyDocument: { type: String, required: true },
    nomineeIdProof: { type: String, required: true },
    addressProof: { type: String, required: true },
    bankProof: { type: String, required: true }
  },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  adminRemarks: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Claim', ClaimSchema);
