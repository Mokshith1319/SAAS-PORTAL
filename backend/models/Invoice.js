const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subscription: { type: mongoose.Schema.Types.ObjectId, ref: 'Subscription' },
  amount: { type: Number, required: true },
  date: { type: Date, default: Date.now },
  status: { type: String, enum: ['paid', 'pending', 'failed'], default: 'paid' },
  pdfUrl: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Invoice', invoiceSchema);
