const mongoose = require('mongoose');

const timetableSchema = new mongoose.Schema({
  // Removed userId field
  dayOfWeek: {
    type: Number,
    required: true,
    min: 0,
    max: 6
  },
  period: {
    type: Number,
    required: true,
    min: 1,
    max: 8
  },
  subjectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject',
    required: true
  }
}, {
  timestamps: true
});

timetableSchema.index({ dayOfWeek: 1, period: 1 }, { unique: true });

module.exports = mongoose.model('Timetable', timetableSchema);