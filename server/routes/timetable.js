const express = require('express');
const router = express.Router();
// Removed auth middleware
const Timetable = require('../models/Timetable');
const Subject = require('../models/Subject');

// Removed auth middleware usage
// GET all timetable entries
router.get('/', async (req, res) => {
  try {
    // Removed userId filter
    const timetable = await Timetable.find().populate('subjectId');
    res.json(timetable);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create/update timetable entry
router.post('/', async (req, res) => {
  try {
    const { dayOfWeek, period, subjectId } = req.body;
    
    if (dayOfWeek === undefined || period === undefined || !subjectId) {
      return res.status(400).json({ error: 'dayOfWeek, period, and subjectId are required' });
    }
    
    // Removed user verification
    
    // Upsert timetable entry
    const timetable = await Timetable.findOneAndUpdate(
      { dayOfWeek, period },
      { dayOfWeek, period, subjectId },
      { new: true, upsert: true }
    ).populate('subjectId');
    
    res.json(timetable);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE timetable entry
router.delete('/:dayOfWeek/:period', async (req, res) => {
  try {
    const { dayOfWeek, period } = req.params;
    
    // Removed userId filter
    const timetable = await Timetable.findOneAndDelete({ dayOfWeek, period });
    
    if (!timetable) {
      return res.status(404).json({ error: 'Timetable entry not found' });
    }
    
    res.json({ message: 'Timetable entry deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;