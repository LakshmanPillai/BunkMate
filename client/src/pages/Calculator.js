import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Calculator.css';

function Calculator() {
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('none');
  const [present, setPresent] = useState(0);
  const [absent, setAbsent] = useState(0);
  const [recoverable, setRecoverable] = useState(0);
  const [targetAttendance, setTargetAttendance] = useState(75);

  useEffect(() => {
    fetchSubjects();
    fetchSettings();
  }, []);

  useEffect(() => {
    if (selectedSubject !== 'none') {
      loadSubjectData();
    } else {
      setPresent(0);
      setAbsent(0);
      setRecoverable(0);
    }
  }, [selectedSubject]);

  const fetchSubjects = async () => {
    try {
      const response = await fetch('/api/subjects');
      if (response.ok) {
        const data = await response.json();
        setSubjects(data);
      }
    } catch (error) {
      console.error('Error fetching subjects:', error);
    }
  };

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/settings');
      if (response.ok) {
        const data = await response.json();
        setTargetAttendance(data.targetAttendance || 75);
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  };

  const loadSubjectData = async () => {
    try {
      const subject = subjects.find(s => s._id === selectedSubject);
      if (subject) {
        setPresent(subject.presentClasses || 0);
        setAbsent((subject.totalClasses - subject.presentClasses) || 0);
        setRecoverable(0);
      }
    } catch (error) {
      console.error('Error loading subject data:', error);
    }
  };

  const adjustValue = (field, delta) => {
    const currentValue = field === 'present' ? present : field === 'absent' ? absent : recoverable;
    const newValue = Math.max(0, currentValue + delta);
    
    if (field === 'present') setPresent(newValue);
    else if (field === 'absent') setAbsent(newValue);
    else setRecoverable(newValue);
  };

  // Calculations
  const totalClasses = present + absent;
  
  const withRecovery = totalClasses > 0
    ? ((present + recoverable) / totalClasses * 100)
    : 0;
    
  const withoutRecovery = totalClasses > 0
    ? (present / totalClasses * 100)
    : 0;

  // Suggestions logic
  const getSuggestion = () => {
    if (selectedSubject === 'none' && totalClasses === 0) {
      return "Select a subject or enter values to calculate attendance";
    }
    
    if (withRecovery >= targetAttendance) {
      const margin = Math.floor((present + recoverable - (targetAttendance / 100 * totalClasses)) / (targetAttendance / 100));
      if (margin > 0) {
        return `You can skip ${margin} more class${margin > 1 ? 'es' : ''}`;
      } else {
        return "You're at your target attendance";
      }
    } else {
      const needed = Math.ceil((targetAttendance * totalClasses - 100 * (present + recoverable)) / (100 - targetAttendance));
      const classesNeeded = Math.max(0, needed);
      
      if (classesNeeded === 0) {
        return "✔ You're at your target attendance";
      } else if (classesNeeded <= 2) {
        return `Attend the next ${classesNeeded} class${classesNeeded > 1 ? 'es' : ''} to stay above ${targetAttendance}%`;
      } else {
        return `Attend ${classesNeeded} more classes to reach your target attendance`;
      }
    }
  };

  return (
    <div className="calculator-page">
      <div className="page-header">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h1 className="page-title">Calculator</h1>
      </div>

      <div className="calculator-content">
        {/* Subject Selector */}
        <div className="section">
          <h2 className="section-title">Select Subject</h2>
          <div className="subject-pills">
            <button
              className={`subject-pill ${selectedSubject === 'none' ? 'selected' : ''}`}
              onClick={() => setSelectedSubject('none')}
            >
              None
            </button>
            {subjects.map(subject => (
              <button
                key={subject._id}
                className={`subject-pill ${selectedSubject === subject._id ? 'selected' : ''}`}
                onClick={() => setSelectedSubject(subject._id)}
                style={{
                  borderColor: selectedSubject === subject._id ? subject.color : 'var(--glass-border)',
                  color: selectedSubject === subject._id ? subject.color : 'var(--text-primary)'
                }}
              >
                {subject.name}
              </button>
            ))}
          </div>
        </div>

        {/* Enter Values */}
        <div className="section">
          <h2 className="section-title">Enter Values</h2>
          <div className="value-containers">
            {/* Present Container */}
            <div className="value-container present">
              <div className="value-header">
                <span className="value-label">Present</span>
              </div>
              <div className="value-controls">
                <button 
                  className="value-btn decrement" 
                  onClick={() => adjustValue('present', -1)}
                >
                  –
                </button>
                <div className="value-display">{present}</div>
                <button 
                  className="value-btn increment" 
                  onClick={() => adjustValue('present', 1)}
                >
                  +
                </button>
              </div>
            </div>

            {/* Absent Container */}
            <div className="value-container absent">
              <div className="value-header">
                <span className="value-label">Absent</span>
              </div>
              <div className="value-controls">
                <button 
                  className="value-btn decrement" 
                  onClick={() => adjustValue('absent', -1)}
                >
                  –
                </button>
                <div className="value-display">{absent}</div>
                <button 
                  className="value-btn increment" 
                  onClick={() => adjustValue('absent', 1)}
                >
                  +
                </button>
              </div>
            </div>

            {/* Recoverable Container */}
            <div className="value-container recoverable">
              <div className="value-header">
                <span className="value-label">Recoverable</span>
              </div>
              <div className="value-controls">
                <button 
                  className="value-btn decrement" 
                  onClick={() => adjustValue('recoverable', -1)}
                >
                  –
                </button>
                <div className="value-display">{recoverable}</div>
                <button 
                  className="value-btn increment" 
                  onClick={() => adjustValue('recoverable', 1)}
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Attendance Calculations */}
        <div className="section">
          <h2 className="section-title">Attendance Calculations</h2>
          <div className="calculation-cards">
            <div className="calculation-card with-recovery">
              <div className="card-header">
                <span className="card-label">With Recovery</span>
              </div>
              <div className="card-value">{withRecovery.toFixed(2)}%</div>
            </div>
            
            <div className="calculation-card without-recovery">
              <div className="card-header">
                <span className="card-label">Without Recovery</span>
              </div>
              <div className="card-value">{withoutRecovery.toFixed(2)}%</div>
            </div>
          </div>
        </div>

        {/* Suggestions */}
        <div className="section">
          <h2 className="section-title">Suggestions</h2>
          <div className="suggestions-card">
            <div className="suggestion-text">{getSuggestion()}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Calculator;