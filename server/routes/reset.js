const express = require('express');
const router = express.Router();
// Removed auth middleware
const Subject = require('../models/Subject');
const Attendance = require('../models/Attendance');
const Task = require('../models/Task');
const Timetable = require('../models/Timetable');
const Settings = require('../models/Settings');

// Removed auth middleware usage
// POST reset all data for the application
router.post('/', async (req, res) => {
  try {
    // Removed userId filters
    await Subject.deleteMany();
    await Attendance.deleteMany();
    await Task.deleteMany();
    await Timetable.deleteMany();
    await Settings.deleteMany();
    
    res.json({ message: 'All data reset successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;