const mongoose = require('mongoose');

const RequestSchema = new mongoose.Schema({
  type: { type: String, enum: ['hospital', 'factory'], required: true },
  name: { type: String, required: true },
  address: { type: String, required: true },
  contact: { type: String, required: true },
  description: { type: String },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

module.exports = mongoose.model('Request', RequestSchema);