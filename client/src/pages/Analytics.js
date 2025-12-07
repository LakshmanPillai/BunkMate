import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
// Removed apiRequest import
import './Analytics.css';

function Analytics() {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      // Replaced apiRequest with fetch
      const response = await fetch('/api/analytics/overview');
      if (response.ok) {
        const data = await response.json();
        setAnalytics(data);
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
  };

  if (!analytics) {
    return <div className="loading">Loading...</div>;
  }

  const calculateClassesNeeded = (percentage, present, total, target) => {
    if (percentage >= target) return 0;
    const needed = Math.ceil((target * total - 100 * present) / (100 - target));
    return Math.max(0, needed);
  };

  return (
    <div className="analytics-page">
      <div className="page-header">
        <h1 className="page-title">Analytics</h1>
        <Link to="/calculator" className="calculator-link">
          Calculator
        </Link>
      </div>

      <div className="overall-stats">
        <div className="overall-card">
          <h2 className="overall-label">Overall Attendance</h2>
          <div className="overall-percentage">
            <span className="percentage-value">{analytics.overall.percentage}%</span>
          </div>
          <div className="overall-details">
            <div className="detail-item">
              <span className="detail-label">Present:</span>
              <span className="detail-value">{analytics.overall.presentClasses}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Total:</span>
              <span className="detail-value">{analytics.overall.totalClasses}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Target:</span>
              <span className="detail-value">{analytics.overall.targetAttendance}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="subjects-analytics">
        <h2 className="section-title">By Subject</h2>
        <div className="subjects-grid">
          {analytics.subjects.map((subject) => (
            <div key={subject.subjectId} className="subject-card">
              <div
                className="subject-color"
                style={{ backgroundColor: subject.color }}
              ></div>
              <div className="subject-info">
                <h3 className="subject-name">{subject.subjectName}</h3>
                <div className="subject-stats">
                  <div className="stat-item">
                    <span className="stat-label">Attendance:</span>
                    <span className="stat-value">{subject.percentage}%</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Present:</span>
                    <span className="stat-value">{subject.presentClasses}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Total:</span>
                    <span className="stat-value">{subject.totalClasses}</span>
                  </div>
                  {calculateClassesNeeded(
                    subject.percentage,
                    subject.presentClasses,
                    subject.totalClasses,
                    analytics.overall.targetAttendance
                  ) > 0 && (
                    <div className="stat-item warning">
                      <span className="stat-label">Need:</span>
                      <span className="stat-value">
                        {calculateClassesNeeded(
                          subject.percentage,
                          subject.presentClasses,
                          subject.totalClasses,
                          analytics.overall.targetAttendance
                        )}{' '}
                        more
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Analytics;