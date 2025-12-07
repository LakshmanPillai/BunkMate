const express = require('express');
const router = express.Router();
// Removed auth middleware
const Task = require('../models/Task');
const Subject = require('../models/Subject');

// Removed auth middleware usage
// GET all tasks (optional subjectId filter)
router.get('/', async (req, res) => {
  try {
    const { subjectId } = req.query;
    let query = {};
    
    if (subjectId) {
      if (subjectId === 'null' || subjectId === 'general') {
        query.subjectId = null;
      } else {
        // Removed user verification
        query.subjectId = subjectId;
      }
    }
    
    const tasks = await Task.find(query).populate('subjectId').sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single task
router.get('/:id', async (req, res) => {
  try {
    // Removed userId filter
    const task = await Task.findById(req.params.id).populate('subjectId');
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create task
router.post('/', async (req, res) => {
  try {
    const { title, description, dueDate, status, subjectId } = req.body;
    
    const task = new Task({
      // Removed userId
      title,
      description: description || '',
      dueDate: dueDate || null,
      status: status || 'pending',
      subjectId: subjectId || null
    });
    
    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT update task
router.put('/:id', async (req, res) => {
  try {
    const { title, description, dueDate, status, subjectId } = req.body;
    
    // Removed userId filter
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description, dueDate, status, subjectId },
      { new: true, runValidators: true }
    );
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    
    res.json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE task
router.delete('/:id', async (req, res) => {
  try {
    // Removed userId filter
    const task = await Task.findByIdAndDelete(req.params.id);
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;