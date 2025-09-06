const mongoose = require('mongoose');

const insuranceSchema = new mongoose.Schema({
  agency: { type: mongoose.Schema.Types.ObjectId, ref: 'Agency', required: true },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  type: { type: String, enum: ['au tiers', 'intermédiaire', 'tous risques'], required: true },
  company: { type: String, required: true },
  policyNumber: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  renewalDate: { type: Date },
  premium: { type: Number },
  contact: {
    name: String,
    phone: String,
    email: String
  },
  documents: [{ url: String, name: String }],
  notes: String
});

module.exports = mongoose.model('Insurance', insuranceSchema);