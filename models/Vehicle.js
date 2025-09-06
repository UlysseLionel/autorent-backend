const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  agency: { type: mongoose.Schema.Types.ObjectId, ref: 'Agency', required: true },
  brand: { type: String, required: true },
  model: { type: String, required: true },
  plate: { type: String, required: true, unique: true },
  year: { type: Number, required: true },
  km: { type: Number, default: 0 },
  pricePerDay: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['available', 'rented', 'maintenance'], 
    default: 'available' 
  },
  image: { type: String }
});

module.exports = mongoose.model('Vehicle', vehicleSchema);