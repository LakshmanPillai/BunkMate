const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  // Removed userId field
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  dueDate: {
    type: String,
    default: null
  },
  status: {
    type: String,
    enum: ['pending', 'completed'],
    default: 'pending'
  },
  subjectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject',
    default: null
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Task', taskSchema);