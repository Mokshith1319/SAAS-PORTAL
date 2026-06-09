const mongoose = require('mongoose');

const planSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  features: [{ type: String }],
  billingCycle: { type: String, enum: ['monthly', 'yearly'], required: true },
}, { timestamps: true });

module.exports = mongoose.model('Plan', planSchema);
