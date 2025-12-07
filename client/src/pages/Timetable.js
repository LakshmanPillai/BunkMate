import React, { useState, useEffect } from 'react';
import Modal from '../components/Modal';
// Removed apiRequest import
import './Timetable.css';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const PERIODS = [1, 2, 3, 4, 5, 6, 7, 8];

function Timetable() {
  const [subjects, setSubjects] = useState([]);
  const [timetable, setTimetable] = useState({});
  const [selectedCell, setSelectedCell] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentWeek, setCurrentWeek] = useState(0);

  useEffect(() => {
    fetchSubjects();
    fetchTimetable();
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

  const fetchTimetable = async () => {
    try {
      // Replaced apiRequest with fetch
      const response = await fetch('/api/timetable');
      if (response.ok) {
        const data = await response.json();
        const timetableMap = {};
        data.forEach(entry => {
          const key = `${entry.dayOfWeek}-${entry.period}`;
          timetableMap[key] = entry;
        });
        setTimetable(timetableMap);
      }
    } catch (error) {
      console.error('Error fetching timetable:', error);
    }
  };

  const handleCellClick = (day, period) => {
    setSelectedCell({ day, period });
    setIsModalOpen(true);
  };

  const handleSubjectSelect = async (subjectId) => {
    if (!selectedCell) return;

    if (subjectId === 'remove') {
      try {
        // Replaced apiRequest with fetch
        const response = await fetch(`/api/timetable/${selectedCell.day}/${selectedCell.period}`, {
          method: 'DELETE'
        });
        if (response.ok) {
          const key = `${selectedCell.day}-${selectedCell.period}`;
          const newTimetable = { ...timetable };
          delete newTimetable[key];
          setTimetable(newTimetable);
        }
      } catch (error) {
        console.error('Error deleting timetable entry:', error);
      }
    } else {
      try {
        // Replaced apiRequest with fetch
        const response = await fetch('/api/timetable', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            dayOfWeek: selectedCell.day,
            period: selectedCell.period,
            subjectId
          })
        });
        if (response.ok) {
          const data = await response.json();
          const key = `${selectedCell.day}-${selectedCell.period}`;
          setTimetable({ ...timetable, [key]: data });
        }
      } catch (error) {
        console.error('Error updating timetable:', error);
      }
    }
    setIsModalOpen(false);
    setSelectedCell(null);
  };

  const getWeekDates = () => {
    const today = new Date();
    const monday = new Date(today);
    const day = monday.getDay();
    const diff = monday.getDate() - day + (day === 0 ? -6 : 1);
    monday.setDate(diff + currentWeek * 7);
    
    const dates = [];
    for (let i = 0; i < 6; i++) { // Changed from 5 to 6 to include Saturday
      const date = new Date(monday);
      date.setDate(monday.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const weekDates = getWeekDates();
  const weekLabel = weekDates.length > 0
    ? `${weekDates[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${weekDates[5].toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}` // Changed index from 4 to 5
    : '';

  const getSubjectForCell = (day, period) => {
    const key = `${day}-${period}`;
    return timetable[key];
  };

  return (
    <div className="timetable-page">
      <div className="page-header">
        <h1 className="page-title">Timetable</h1>
        <div className="week-navigation">
          <button className="nav-button" onClick={() => setCurrentWeek(currentWeek - 1)}>←</button>
          <span className="week-label">{weekLabel}</span>
          <button className="nav-button" onClick={() => setCurrentWeek(currentWeek + 1)}>→</button>
        </div>
      </div>

      <div className="timetable-container">
        <div className="timetable-grid">
          <div className="timetable-header">
            <div className="period-header"></div>
            {DAYS.map((day, index) => ( // Removed slice to show all days
              <div key={day} className="day-header">
                <div className="day-name">{day}</div>
                <div className="day-date">
                  {weekDates[index]?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </div>
              </div>
            ))}
          </div>

          {PERIODS.map(period => (
            <div key={period} className="timetable-row">
              <div className="period-label">Period {period}</div>
              {DAYS.map((day, dayIndex) => { // Removed slice to show all days
                const entry = getSubjectForCell(dayIndex, period);
                return (
                  <div
                    key={`${day}-${period}`}
                    className={`timetable-cell ${entry ? 'filled' : 'empty'}`}
                    onClick={() => handleCellClick(dayIndex, period)}
                    style={entry ? { backgroundColor: entry.subjectId?.color || '#4ECDC4' } : {}}
                  >
                    {entry ? (
                      <span className="subject-chip">{entry.subjectId?.name || 'Unknown'}</span>
                    ) : (
                      <span className="add-icon">+</span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedCell(null);
        }}
        title="Select Subject"
      >
        <div className="subject-select-list">
          <button
            className="subject-option remove"
            onClick={() => handleSubjectSelect('remove')}
          >
            Remove
          </button>
          {subjects.map(subject => (
            <button
              key={subject._id}
              className="subject-option"
              style={{ borderLeftColor: subject.color }}
              onClick={() => handleSubjectSelect(subject._id)}
            >
              <div
                className="subject-color-dot"
                style={{ backgroundColor: subject.color }}
              ></div>
              {subject.name}
            </button>
          ))}
        </div>
      </Modal>
    </div>
  );
}

export default Timetable;