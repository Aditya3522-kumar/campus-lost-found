const mongoose = require('mongoose')

const FoundSchema = new mongoose.Schema({
  itemName: { type: String, required: true },
  category: { type: String, default: 'others' },
  description: String,
  locationFound: String,
  dateFound: Date,
  finderName: String,
  finderContact: String,
  imageUrl: String,
  claimed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
})

module.exports = mongoose.model('FoundItem', FoundSchema)
