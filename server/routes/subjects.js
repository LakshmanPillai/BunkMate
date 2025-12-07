const express = require('express');
const router = express.Router();
// Removed auth middleware
const Subject = require('../models/Subject');
const Attendance = require('../models/Attendance');

// Removed auth middleware usage
// GET all subjects
router.get('/', async (req, res) => {
  try {
    // Removed userId filter
    const subjects = await Subject.find().sort({ createdAt: -1 });
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single subject
router.get('/:id', async (req, res) => {
  try {
    // Removed userId filter
    const subject = await Subject.findById(req.params.id);
    if (!subject) {
      return res.status(404).json({ error: 'Subject not found' });
    }
    res.json(subject);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create subject
router.post('/', async (req, res) => {
  try {
    const { name, color, totalClasses, presentClasses } = req.body;
    const subject = new Subject({
      // Removed userId
      name,
      color,
      totalClasses: totalClasses || 0,
      presentClasses: presentClasses || 0
    });
    await subject.save();
    res.status(201).json(subject);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT update subject
router.put('/:id', async (req, res) => {
  try {
    const { name, color, totalClasses, presentClasses } = req.body;
    // Removed userId filter
    const subject = await Subject.findByIdAndUpdate(
      req.params.id,
      { name, color, totalClasses, presentClasses },
      { new: true, runValidators: true }
    );
    
    if (!subject) {
      return res.status(404).json({ error: 'Subject not found' });
    }
    
    res.json(subject);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE subject
router.delete('/:id', async (req, res) => {
  try {
    // Removed userId filter
    const subject = await Subject.findByIdAndDelete(req.params.id);
    
    if (!subject) {
      return res.status(404).json({ error: 'Subject not found' });
    }
    
    // Also delete related attendance records
    await Attendance.deleteMany({ subjectId: req.params.id });
    
    res.json({ message: 'Subject deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;