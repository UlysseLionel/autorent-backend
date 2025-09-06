const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['admin', 'employee', 'comptable', 'superadmin'], 
    default: 'employee' 
  },
  agency: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Agency',
    required: function() { return this.role !== 'superadmin'; }
  },
  fcmToken: { type: String },
  language: { type: String, default: 'fr' },
  currency: { type: String, default: 'EUR' }
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

module.exports = mongoose.model('User', userSchema);