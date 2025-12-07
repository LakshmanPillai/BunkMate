const express = require('express');
const router = express.Router();
// Removed auth middleware
const Attendance = require('../models/Attendance');
const Subject = require('../models/Subject');

// Removed auth middleware usage
// GET attendance for a subject (optional month filter)
router.get('/:subjectId', async (req, res) => {
  try {
    const { subjectId } = req.params;
    const { month } = req.query;
    
    // Removed user verification
    
    let query = { subjectId };
    if (month) {
      const [year, monthNum] = month.split('-');
      const startDate = `${year}-${monthNum}-01`;
      const endDate = `${year}-${monthNum}-31`;
      query.date = { $gte: startDate, $lte: endDate };
    }
    
    const records = await Attendance.find(query).sort({ date: 1 });
    res.json(records);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Helper function to update subject statistics
async function updateSubjectStats(subjectId) {
  try {
    // Get all attendance records for this subject (excluding 'no_class')
    const allRecords = await Attendance.find({ subjectId });
    
    // Filter out 'no_class' records for total classes count
    const classRecords = allRecords.filter(r => r.status !== 'no_class');
    
    // Calculate totals
    const totalClasses = classRecords.length;
    const presentClasses = classRecords.filter(r => 
      r.status === 'present' || r.status === 'recoverable'
    ).length;
    
    // Update subject
    await Subject.findByIdAndUpdate(
      subjectId,
      { totalClasses, presentClasses },
      { new: true }
    );
  } catch (error) {
    console.error('Error updating subject stats:', error);
  }
}

// POST create or update attendance
router.post('/', async (req, res) => {
  try {
    const { subjectId, date, status } = req.body;
    
    if (!subjectId || !date || !status) {
      return res.status(400).json({ error: 'subjectId, date, and status are required' });
    }
    
    // Removed user verification
    
    // Check if record already exists
    let record = await Attendance.findOne({ subjectId, date });
    
    if (record) {
      // Update existing record
      record.status = status;
      await record.save();
    } else {
      // Create new record
      record = new Attendance({
        // Removed userId
        subjectId,
        date,
        status
      });
      await record.save();
    }
    
    // Update subject statistics
    await updateSubjectStats(subjectId);
    
    res.json(record);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;