import React from 'react';
import { useNavigate } from 'react-router-dom';
import './SubjectCard.css';

function SubjectCard({ subject, onDelete }) {
  const navigate = useNavigate();
  const percentage = subject.totalClasses > 0
    ? Math.round((subject.presentClasses / subject.totalClasses) * 100)
    : 0;

  const handleClick = () => {
    navigate(`/subjects/${subject._id}`);
  };

  const handleDelete = (e) => {
    e.stopPropagation(); // Prevent the card click event from firing
    if (onDelete) {
      onDelete(subject._id);
    }
  };

  return (
    <div className="subject-card" onClick={handleClick}>
      <div className="subject-header">
        <div
          className="subject-color"
          style={{ backgroundColor: subject.color }}
        ></div>
        <h3 className="subject-name">{subject.name}</h3>
        <button 
          className="delete-button"
          onClick={handleDelete}
          aria-label="Delete subject"
        >
          ×
        </button>
      </div>
      <div className="subject-stats">
        <div className="stat-item">
          <span className="stat-label">Total:</span>
          <span className="stat-value">{subject.totalClasses}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Present:</span>
          <span className="stat-value">{subject.presentClasses}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Attendance:</span>
          <span className="stat-value percentage">{percentage}%</span>
        </div>
      </div>
    </div>
  );
}

export default SubjectCard;