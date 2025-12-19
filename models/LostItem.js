const mongoose = require('mongoose')

const LostSchema = new mongoose.Schema({
  itemName: { type: String, required: true },
  category: { type: String, default: 'others' },
  description: String,
  locationLost: String,
  dateLost: Date,
  reporterName: String,
  reporterContact: String,
  imageUrl: String,
  claimed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
})

module.exports = mongoose.model('LostItem', LostSchema)
