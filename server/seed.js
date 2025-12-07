const mongoose = require('mongoose');
require('dotenv').config();

const Subject = require('./models/Subject');
const Attendance = require('./models/Attendance');
const Task = require('./models/Task');
const Settings = require('./models/Settings');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/attendance_app';

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB for seeding');
    
    // Clear existing data
    await Subject.deleteMany({});
    await Attendance.deleteMany({});
    await Task.deleteMany({});
    await Settings.deleteMany({});
    
    // Create default settings
    const settings = new Settings({
      targetAttendance: 75,
      theme: 'dark'
      // Removed showWeekends
    });
    await settings.save();
    console.log('Created default settings');
    
    // Create sample subjects
    const mathSubject = new Subject({
      name: 'Mathematics',
      color: '#FF6B6B',
      totalClasses: 20,
      presentClasses: 16
    });
    await mathSubject.save();
    console.log('Created Mathematics subject');
    
    const physicsSubject = new Subject({
      name: 'Physics',
      color: '#4ECDC4',
      totalClasses: 18,
      presentClasses: 14
    });
    await physicsSubject.save();
    console.log('Created Physics subject');
    
    // Create sample attendance records
    const today = new Date();
    const dates = [];
    for (let i = 0; i < 20; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      dates.push(date.toISOString().split('T')[0]);
    }
    
    for (let i = 0; i < 20; i++) {
      const status = i < 16 ? 'present' : 'absent';
      await Attendance.create({
        subjectId: mathSubject._id,
        date: dates[i],
        status: status
      });
    }
    
    for (let i = 0; i < 18; i++) {
      const status = i < 14 ? 'present' : 'absent';
      await Attendance.create({
        subjectId: physicsSubject._id,
        date: dates[i],
        status: status
      });
    }
    console.log('Created sample attendance records');
    
    // Create sample task
    const task = new Task({
      title: 'Complete Assignment 1',
      description: 'Finish the mathematics assignment',
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'pending',
      subjectId: mathSubject._id
    });
    await task.save();
    console.log('Created sample task');
    
    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seed();