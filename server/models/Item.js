const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  itemName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  price: {
    type: String,
    required: true,
    trim: true
  },
  condition: {
    type: String,
    required: true,
    enum: ['New', 'Used', 'Like New']
  },
  contactInfo: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    required: true,
    enum: ['Available', 'Sold'],
    default: 'Available'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Item', itemSchema);
