const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  customerId: mongoose.Types.ObjectId,
  name: String,
  role: String,
  address: String,
  phone: String,
  email: String,
  status:String,
  joinedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('customer', customerSchema);
