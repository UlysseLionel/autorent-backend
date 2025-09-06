const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  agency: { type: mongoose.Schema.Types.ObjectId, ref: 'Agency', required: true },
  client: {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    license: { type: String }
  },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  totalPrice: { type: Number, required: true },
  deposit: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ['confirmed', 'in progress', 'completed', 'canceled'],
    default: 'confirmed'
  },
  checkOut: {
    km: Number,
    fuelLevel: { type: String, enum: ['E', '1/4', '1/2', '3/4', 'F'] },
    photos: [{ url: String, label: String }],
    notes: String,
    timestamp: { type: Date, default: Date.now }
  },
  checkIn: {
    km: Number,
    fuelLevel: { type: String, enum: ['E', '1/4', '1/2', '3/4', 'F'] },
    photos: [{ url: String, label: String }],
    notes: String,
    timestamp: { type: Date }
  }
}, { timestamps: true });

module.exports = mongoose.model('Reservation', reservationSchema);