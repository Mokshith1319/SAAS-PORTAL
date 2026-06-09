const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['User', 'Manager', 'Admin'], default: 'User' },
  teamId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Reference to Manager
  subscription: { type: mongoose.Schema.Types.ObjectId, ref: 'Subscription' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
