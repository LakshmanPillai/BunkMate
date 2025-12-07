const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
  // Removed userId field
  name: {
    type: String,
    required: true,
    trim: true
  },
  color: {
    type: String,
    required: true
  },
  totalClasses: {
    type: Number,
    default: 0
  },
  presentClasses: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Subject', subjectSchema);