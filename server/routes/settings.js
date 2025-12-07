const express = require('express');
const router = express.Router();
// Removed auth middleware
const Settings = require('../models/Settings');

// Removed auth middleware usage
// GET settings (create default if none exists)
router.get('/', async (req, res) => {
  try {
    // For simplicity, we'll use a fixed ID for the single settings document
    let settings = await Settings.findOne();
    if (!settings) {
      settings = new Settings({
        // Removed userId
        targetAttendance: 75,
        theme: 'dark'
        // Removed showWeekends
      });
      await settings.save();
    }
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update settings
router.put('/', async (req, res) => {
  try {
    // For simplicity, we'll use a fixed ID for the single settings document
    let settings = await Settings.findOne();
    if (!settings) {
      settings = new Settings({
        // Removed userId
        targetAttendance: 75,
        theme: 'dark'
        // Removed showWeekends
      });
    }
    
    // Removed showWeekends from destructuring
    const { targetAttendance, theme } = req.body;
    if (targetAttendance !== undefined) settings.targetAttendance = targetAttendance;
    if (theme !== undefined) settings.theme = theme;
    // Removed showWeekends update
    
    await settings.save();
    res.json(settings);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;