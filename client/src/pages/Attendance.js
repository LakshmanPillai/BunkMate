import React, { useState, useEffect } from 'react';
// Removed useNavigate import since we're not using it for authentication redirects
import SubjectCard from '../components/SubjectCard';
import Modal from '../components/Modal';
// Removed apiRequest import
import './Attendance.css';

const COLORS = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F',
  '#9B59B6', '#E67E22', '#1ABC9C', '#3498DB', '#E74C3C', '#2ECC71'
];

function Attendance() {
  // Removed navigate since we're not using it for authentication redirects
  const [subjects, setSubjects] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    color: COLORS[0],
    totalClasses: '',
    presentClasses: '',
    hasPreviousData: false
  });

  useEffect(() => {
    fetchSubjects();
  }, []);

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
      const subjectData = {
        name: formData.name,
        color: formData.color,
        totalClasses: formData.hasPreviousData ? parseInt(formData.totalClasses) || 0 : 0,
        presentClasses: formData.hasPreviousData ? parseInt(formData.presentClasses) || 0 : 0
      };

      // Replaced apiRequest with fetch
      const response = await fetch('/api/subjects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(subjectData)
      });
      
      if (!response.ok) {
        throw new Error('Failed to create subject');
      }

      setIsModalOpen(false);
      setFormData({
        name: '',
        color: COLORS[0],
        totalClasses: '',
        presentClasses: '',
        hasPreviousData: false
      });
      fetchSubjects();
    } catch (error) {
      console.error('Error creating subject:', error);
      alert('Failed to create subject');
    }
  };

  const handleDeleteSubject = async (subjectId) => {
    if (window.confirm('Are you sure you want to delete this subject? This will also delete all associated attendance records and tasks.')) {
      try {
        const response = await fetch(`/api/subjects/${subjectId}`, {
          method: 'DELETE',
        });
        
        if (!response.ok) {
          throw new Error('Failed to delete subject');
        }
        
        // Refresh the subjects list
        fetchSubjects();
      } catch (error) {
        console.error('Error deleting subject:', error);
        alert('Failed to delete subject');
      }
    }
  };

  const filteredSubjects = subjects.filter(subject =>
    subject.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="attendance-page">
      <div className="page-header">
        <h1 className="page-title">Attendance</h1>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search subjects..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="page-content">
        {filteredSubjects.length === 0 && subjects.length === 0 ? (
          <div className="empty-state">
            <p className="empty-text">No subjects yet</p>
            <button
              className="btn btn-primary"
              onClick={() => setIsModalOpen(true)}
            >
              Add First Subject
            </button>
          </div>
        ) : filteredSubjects.length === 0 ? (
          <div className="empty-state">
            <p className="empty-text">No subjects found</p>
          </div>
        ) : (
          <div className="subjects-list">
            {filteredSubjects.map((subject) => (
              <SubjectCard 
                key={subject._id} 
                subject={subject} 
                onDelete={handleDeleteSubject}
              />
            ))}
          </div>
        )}

        <button
          className="fab"
          onClick={() => setIsModalOpen(true)}
          aria-label="Add Subject"
        >
          +
        </button>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Subject"
      >
        <form onSubmit={handleSubmit} className="subject-form">
          <div className="form-group">
            <label htmlFor="subject-name">Subject Name</label>
            <input
              id="subject-name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter subject name"
            />
          </div>

          <div className="form-group">
            <label>Color</label>
            <div className="color-picker">
              {COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  className={`color-option ${formData.color === color ? 'selected' : ''}`}
                  style={{ backgroundColor: color }}
                  onClick={() => setFormData({ ...formData, color })}
                  aria-label={`Select color ${color}`}
                />
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={formData.hasPreviousData}
                onChange={(e) =>
                  setFormData({ ...formData, hasPreviousData: e.target.checked })
                }
              />
              Has previous data?
            </label>
          </div>

          {formData.hasPreviousData && (
            <>
              <div className="form-group">
                <label htmlFor="total-classes">Total Classes</label>
                <input
                  id="total-classes"
                  type="number"
                  min="0"
                  value={formData.totalClasses}
                  onChange={(e) =>
                    setFormData({ ...formData, totalClasses: e.target.value })
                  }
                  placeholder="0"
                />
              </div>

              <div className="form-group">
                <label htmlFor="present-classes">Present Classes</label>
                <input
                  id="present-classes"
                  type="number"
                  min="0"
                  value={formData.presentClasses}
                  onChange={(e) =>
                    setFormData({ ...formData, presentClasses: e.target.value })
                  }
                  placeholder="0"
                />
              </div>
            </>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setIsModalOpen(false)}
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

export default Attendance;