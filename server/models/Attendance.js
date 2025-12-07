const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  // Removed userId field
  subjectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject',
    required: true
  },
  date: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['present', 'absent', 'no_class', 'recoverable'],
    required: true
  }
}, {
  timestamps: true
});

attendanceSchema.index({ subjectId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Attendance', attendanceSchema);