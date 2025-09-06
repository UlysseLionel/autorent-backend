const mongoose = require('mongoose');

const agencySchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: String,
  city: String,
  country: { type: String, required: true },
  phone: String,
  email: String,
  defaultLanguage: { type: String, default: 'fr' },
  defaultCurrency: { type: String, default: 'EUR' },
  logo: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Agency', agencySchema);