import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CalendarView from '../components/CalendarView';
import StatsCard from '../components/StatsCard';
import Modal from '../components/Modal';
// Removed apiRequest import
import './SubjectDetail.css';

function SubjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [subject, setSubject] = useState(null);
  const [activeTab, setActiveTab] = useState('calendar');
  const [currentMonth, setCurrentMonth] = useState(new Date().toISOString().slice(0, 7));
  const [attendance, setAttendance] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [targetAttendance, setTargetAttendance] = useState(75);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskForm, setTaskForm] = useState({
    title: '',
    description: '',
    dueDate: ''
  });

  useEffect(() => {
    fetchSubject();
    fetchAttendance();
    fetchTasks();
    fetchSettings();
  }, [id, currentMonth]);

  const fetchSettings = async () => {
    try {
      // Replaced apiRequest with fetch
      const response = await fetch('/api/settings');
      if (response.ok) {
        const data = await response.json();
        setTargetAttendance(data.targetAttendance || 75);
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  };

  const fetchSubject = async () => {
    try {
      // Replaced apiRequest with fetch
      const response = await fetch(`/api/subjects/${id}`);
      if (response.ok) {
        const data = await response.json();
        setSubject(data);
      }
    } catch (error) {
      console.error('Error fetching subject:', error);
    }
  };

  const fetchAttendance = async () => {
    try {
      // Replaced apiRequest with fetch
      const response = await fetch(`/api/attendance/${id}?month=${currentMonth}`);
      if (response.ok) {
        const data = await response.json();
        setAttendance(data);
      }
    } catch (error) {
      console.error('Error fetching attendance:', error);
    }
  };

  const fetchTasks = async () => {
    try {
      // Replaced apiRequest with fetch
      const response = await fetch(`/api/tasks?subjectId=${id}`);
      if (response.ok) {
        const data = await response.json();
        setTasks(data);
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const handleStatusChange = () => {
    fetchSubject();
    fetchAttendance();
  };

  const calculateStats = () => {
    const total = attendance.filter(a => a.status !== 'no_class').length;
    const present = attendance.filter(a => a.status === 'present' || a.status === 'recoverable').length;
    const absent = attendance.filter(a => a.status === 'absent').length;
    const recoverable = attendance.filter(a => a.status === 'recoverable').length;
    return { total, present, absent, recoverable };
  };

  const handleExport = () => {
    const data = {
      subject: subject,
      attendance: attendance,
      tasks: tasks,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${subject.name.replace(/\s+/g, '_')}_data.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleTaskSubmit = async (e) => {
    e.preventDefault();
    try {
      // Replaced apiRequest with fetch
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...taskForm,
          subjectId: id,
          status: 'pending'
        })
      });
      if (response.ok) {
        setIsTaskModalOpen(false);
        setTaskForm({ title: '', description: '', dueDate: '' });
        fetchTasks();
      }
    } catch (error) {
      console.error('Error creating task:', error);
    }
  };

  const handleTaskToggle = async (taskId, currentStatus) => {
    try {
      const task = tasks.find(t => t._id === taskId);
      // Replaced apiRequest with fetch
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...task,
          status: currentStatus === 'pending' ? 'completed' : 'pending'
        })
      });
      if (response.ok) {
        fetchTasks();
      }
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleDeleteSubject = async () => {
    if (window.confirm('Are you sure you want to delete this subject? This will also delete all associated attendance records and tasks.')) {
      try {
        const response = await fetch(`/api/subjects/${id}`, {
          method: 'DELETE',
        });
        
        if (!response.ok) {
          throw new Error('Failed to delete subject');
        }
        
        // Navigate back to attendance page after successful deletion
        navigate('/attendance');
      } catch (error) {
        console.error('Error deleting subject:', error);
        alert('Failed to delete subject');
      }
    }
  };

  if (!subject) {
    return <div className="loading">Loading...</div>;
  }

  const percentage = subject.totalClasses > 0
    ? Math.round((subject.presentClasses / subject.totalClasses) * 100)
    : 0;

  const stats = calculateStats();

  return (
    <div className="subject-detail-page">
      <div className="subject-header">
        <button className="back-button" onClick={() => navigate('/attendance')}>
          ← Back
        </button>
        <div className="subject-info">
          <div
            className="subject-color-badge"
            style={{ backgroundColor: subject.color }}
          ></div>
          <div>
            <h1 className="subject-title">{subject.name}</h1>
            <p className="subject-percentage">{percentage}% Attendance</p>
          </div>
        </div>
        <div className="subject-actions">
          <button className="export-button" onClick={handleExport}>
            Export
          </button>
          <button className="delete-button" onClick={handleDeleteSubject}>
            Delete
          </button>
        </div>
      </div>

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'calendar' ? 'active' : ''}`}
          onClick={() => setActiveTab('calendar')}
        >
          Calendar
        </button>
        <button
          className={`tab ${activeTab === 'statistics' ? 'active' : ''}`}
          onClick={() => setActiveTab('statistics')}
        >
          Statistics
        </button>
        <button
          className={`tab ${activeTab === 'tasks' ? 'active' : ''}`}
          onClick={() => setActiveTab('tasks')}
        >
          Tasks
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'calendar' && (
          <div>
            <div className="month-selector">
              <button
                onClick={() => {
                  const [year, month] = currentMonth.split('-');
                  const newDate = new Date(year, month - 1, 1);
                  newDate.setMonth(newDate.getMonth() - 1);
                  setCurrentMonth(newDate.toISOString().slice(0, 7));
                }}
              >
                ←
              </button>
              <span>{new Date(currentMonth + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
              <button
                onClick={() => {
                  const [year, month] = currentMonth.split('-');
                  const newDate = new Date(year, month - 1, 1);
                  newDate.setMonth(newDate.getMonth() + 1);
                  setCurrentMonth(newDate.toISOString().slice(0, 7));
                }}
              >
                →
              </button>
            </div>
            <CalendarView
              subjectId={id}
              month={currentMonth}
              onStatusChange={handleStatusChange}
            />
          </div>
        )}

        {activeTab === 'statistics' && (
          <div className="statistics-content">
            <div className="stats-cards-grid">
              <StatsCard label="Total Classes" value={stats.total} color="#4ECDC4" />
              <StatsCard label="Present" value={stats.present} color="#4CAF50" />
              <StatsCard label="Absent" value={stats.absent} color="#f44336" />
              <StatsCard label="Recoverable" value={stats.recoverable} color="#FF9800" />
            </div>
            
            <div className="attendance-analysis">
              <h3 className="analysis-title">Attendance Analysis</h3>
              {stats.total > 0 && percentage < targetAttendance ? (
                <p className="analysis-text">
                  To reach {targetAttendance}% you need {Math.max(0, Math.ceil((targetAttendance * stats.total - 100 * stats.present) / (100 - targetAttendance)))} more consecutive classes.
                </p>
              ) : stats.total > 0 && percentage >= targetAttendance ? (
                <p className="analysis-text success">
                  You are above the target attendance of {targetAttendance}%.
                </p>
              ) : (
                <p className="analysis-text">
                  Start marking attendance to see analysis.
                </p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="tasks-content">
            {tasks.length === 0 ? (
              <div className="empty-state">
                <p className="empty-text">No tasks for this subject</p>
                <button
                  className="btn btn-primary"
                  onClick={() => setIsTaskModalOpen(true)}
                >
                  Add Task
                </button>
              </div>
            ) : (
              <div className="tasks-list">
                {tasks.map((task) => (
                  <div key={task._id} className="task-item">
                    <input
                      type="checkbox"
                      checked={task.status === 'completed'}
                      onChange={() => handleTaskToggle(task._id, task.status)}
                    />
                    <div className="task-info">
                      <h3 className={`task-title ${task.status === 'completed' ? 'completed' : ''}`}>
                        {task.title}
                      </h3>
                      {task.description && (
                        <p className="task-description">{task.description}</p>
                      )}
                      {task.dueDate && (
                        <p className="task-due-date">Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
            <button
              className="fab"
              onClick={() => setIsTaskModalOpen(true)}
              aria-label="Add Task"
            >
              +
            </button>
          </div>
        )}
      </div>

      <Modal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        title="Add Task"
      >
        <form onSubmit={handleTaskSubmit} className="task-form">
          <div className="form-group">
            <label htmlFor="task-title">Title</label>
            <input
              id="task-title"
              type="text"
              required
              value={taskForm.title}
              onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
              placeholder="Enter task title"
            />
          </div>
          <div className="form-group">
            <label htmlFor="task-description">Description (Optional)</label>
            <textarea
              id="task-description"
              value={taskForm.description}
              onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
              placeholder="Enter task description"
              rows="3"
            />
          </div>
          <div className="form-group">
            <label htmlFor="task-due-date">Due Date (Optional)</label>
            <input
              id="task-due-date"
              type="date"
              value={taskForm.dueDate}
              onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
            />
          </div>
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setIsTaskModalOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default SubjectDetail;