const mongoose = require('mongoose');

const loginLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  email: { type: String, required: true },
  agency: { type: mongoose.Schema.Types.ObjectId, ref: 'Agency' },
  role: { type: String },
  ip: { type: String },
  userAgent: { type: String },
  success: { type: Boolean, required: true },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('LoginLog', loginLogSchema);