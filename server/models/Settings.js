const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  // Removed userId field (now using a single settings document for the app)
  targetAttendance: {
    type: Number,
    default: 75,
    min: 0,
    max: 100
  },
  theme: {
    type: String,
    enum: ['light', 'dark'],
    default: 'dark'
  }
  // Removed showWeekends field
}, {
  timestamps: true
});

module.exports = mongoose.model('Settings', settingsSchema);