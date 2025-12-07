const express = require('express');
const router = express.Router();
// Removed auth middleware
const Subject = require('../models/Subject');
const Attendance = require('../models/Attendance');
const Settings = require('../models/Settings');

// Removed auth middleware usage
// GET analytics overview
router.get('/overview', async (req, res) => {
  try {
    // Removed userId filter
    const subjects = await Subject.find();
    const settingsDoc = await Settings.findOne();
    const target = settingsDoc ? settingsDoc.targetAttendance : 75;
    
    const analytics = [];
    let totalClassesAll = 0;
    let presentClassesAll = 0;
    
    for (const subject of subjects) {
      // Removed userId filter
      const records = await Attendance.find({ subjectId: subject._id });
      const totalClasses = records.filter(r => r.status !== 'no_class').length;
      const presentClasses = records.filter(r => 
        r.status === 'present' || r.status === 'recoverable'
      ).length;
      
      const percentage = totalClasses > 0 ? (presentClasses / totalClasses * 100) : 0;
      
      totalClassesAll += totalClasses;
      presentClassesAll += presentClasses;
      
      analytics.push({
        subjectId: subject._id,
        subjectName: subject.name,
        color: subject.color,
        totalClasses,
        presentClasses,
        percentage: parseFloat(percentage.toFixed(1))
      });
    }
    
    const overallPercentage = totalClassesAll > 0 ? (presentClassesAll / totalClassesAll * 100) : 0;
    
    res.json({
      subjects: analytics,
      overall: {
        totalClasses: totalClassesAll,
        presentClasses: presentClassesAll,
        percentage: parseFloat(overallPercentage.toFixed(1)),
        targetAttendance: target
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;