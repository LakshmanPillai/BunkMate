import React, { useState, useEffect } from 'react';
import Modal from '../components/Modal';
// Removed apiRequest import
import './Tasks.css';

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [filter, setFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskForm, setTaskForm] = useState({
    title: '',
    description: '',
    dueDate: '',
    subjectId: 'null'
  });

  useEffect(() => {
    fetchTasks();
    fetchSubjects();
  }, [filter]);

  const fetchTasks = async () => {
    try {
      const url = filter === 'all' || filter === 'null'
        ? '/api/tasks'
        : `/api/tasks?subjectId=${filter}`;
      // Replaced apiRequest with fetch
      const response = await fetch(url);
      if (response.ok) {
        let data = await response.json();
        if (filter === 'null') {
          data = data.filter(task => !task.subjectId);
        }
        setTasks(data);
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const fetchSubjects = async () => {
    try {
      // Replaced apiRequest with fetch
      const response = await fetch('/api/subjects');
      if (response.ok) {
        const data = await response.json();
        setSubjects(data);
      }
    } catch (error) {
      console.error('Error fetching subjects:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editingTask
        ? `/api/tasks/${editingTask._id}`
        : '/api/tasks';
      const method = editingTask ? 'PUT' : 'POST';

      // Replaced apiRequest with fetch
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...taskForm,
          status: editingTask?.status || 'pending'
        })
      });
      
      if (!response.ok) {
        throw new Error('Failed to save task');
      }

      setIsModalOpen(false);
      setEditingTask(null);
      setTaskForm({ title: '', description: '', dueDate: '', subjectId: 'null' });
      fetchTasks();
    } catch (error) {
      console.error('Error saving task:', error);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setTaskForm({
      title: task.title,
      description: task.description || '',
      dueDate: task.dueDate || '',
      subjectId: task.subjectId ? task.subjectId._id : 'null'
    });
    setIsModalOpen(true);
  };

  const handleToggle = async (task) => {
    try {
      // Replaced apiRequest with fetch
      const response = await fetch(`/api/tasks/${task._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...task,
          status: task.status === 'pending' ? 'completed' : 'pending'
        })
      });
      if (response.ok) {
        fetchTasks();
      }
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleDelete = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      // Replaced apiRequest with fetch
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        fetchTasks();
      }
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const filteredTasks = filter === 'all'
    ? tasks
    : filter === 'null'
    ? tasks.filter(t => !t.subjectId)
    : tasks.filter(t => t.subjectId && t.subjectId._id === filter);

  return (
    <div className="tasks-page">
      <div className="page-header">
        <h1 className="page-title">Tasks</h1>
      </div>

      <div className="filter-controls">
        <select
          className="filter-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Tasks</option>
          <option value="null">General Tasks</option>
          {subjects.map(subject => (
            <option key={subject._id} value={subject._id}>
              {subject.name}
            </option>
          ))}
        </select>
      </div>

      <div className="tasks-list">
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <p className="empty-text">
              {filter === 'all' ? 'No tasks yet' : 'No tasks found'}
            </p>
            <button
              className="btn btn-primary"
              onClick={() => setIsModalOpen(true)}
            >
              Add Task
            </button>
          </div>
        ) : (
          filteredTasks.map(task => (
            <div key={task._id} className="task-item">
              <input
                type="checkbox"
                checked={task.status === 'completed'}
                onChange={() => handleToggle(task)}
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
                {task.subjectId && (
                  <span
                    className="task-subject"
                    style={{ backgroundColor: task.subjectId.color }}
                  >
                    {task.subjectId.name}
                  </span>
                )}
              </div>
              <div className="task-actions">
                <button
                  className="btn btn-icon"
                  onClick={() => handleEdit(task)}
                  aria-label="Edit"
                >
                  ✏️
                </button>
                <button
                  className="btn btn-icon btn-danger"
                  onClick={() => handleDelete(task._id)}
                  aria-label="Delete"
                >
Del
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <button
        className="fab"
        onClick={() => setIsModalOpen(true)}
        aria-label="Add Task"
      >
        +
      </button>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTask(null);
          setTaskForm({ title: '', description: '', dueDate: '', subjectId: 'null' });
        }}
        title={editingTask ? 'Edit Task' : 'Add Task'}
      >
        <form onSubmit={handleSubmit} className="task-form">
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
          
          <div className="form-group">
            <label htmlFor="task-subject">Subject (Optional)</label>
            <select
              id="task-subject"
              value={taskForm.subjectId}
              onChange={(e) => setTaskForm({ ...taskForm, subjectId: e.target.value })}
            >
              <option value="null">None</option>
              {subjects.map(subject => (
                <option key={subject._id} value={subject._id}>
                  {subject.name}
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setIsModalOpen(false);
                setEditingTask(null);
                setTaskForm({ title: '', description: '', dueDate: '', subjectId: 'null' });
              }}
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

export default Tasks;