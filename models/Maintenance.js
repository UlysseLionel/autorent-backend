const mongoose = require('mongoose');

const maintenanceSchema = new mongoose.Schema({
  agency: { type: mongoose.Schema.Types.ObjectId, ref: 'Agency', required: true },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  type: { type: String, enum: ['vidange', 'contrôle technique', 'réparation', 'autre'], required: true },
  date_prevue: { type: Date, required: true },
  date_reelle: { type: Date },
  cout: { type: Number },
  garage: { type: String },
  notes: { type: String },
  nextKm: { type: Number },
  doneAtKm: { type: Number }
});

module.exports = mongoose.model('Maintenance', maintenanceSchema);