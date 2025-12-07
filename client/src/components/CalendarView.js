import React, { useState, useEffect } from 'react';
// Removed apiRequest import
import './CalendarView.css';

const STATUSES = ['present', 'absent', 'no_class', 'recoverable'];
const STATUS_LABELS = {
  present: 'Present',
  absent: 'Absent',
  no_class: 'No Class',
  recoverable: 'Recoverable'
};
const STATUS_COLORS = {
  present: '#4CAF50',
  absent: '#f44336',
  no_class: '#757575',
  recoverable: '#FF9800'
};

function CalendarView({ subjectId, month, onStatusChange }) {
  const [attendance, setAttendance] = useState({});
  const [year, monthNum] = month.split('-').map(Number);
  const firstDay = new Date(year, monthNum - 1, 1).getDay();
  const daysInMonth = new Date(year, monthNum, 0).getDate();

  useEffect(() => {
    fetchAttendance();
  }, [subjectId, month]);

  const fetchAttendance = async () => {
    try {
      // Replaced apiRequest with fetch
      const response = await fetch(`/api/attendance/${subjectId}?month=${month}`);
      if (response.ok) {
        const data = await response.json();
        const attendanceMap = {};
        data.forEach(record => {
          attendanceMap[record.date] = record.status;
        });
        setAttendance(attendanceMap);
      }
    } catch (error) {
      console.error('Error fetching attendance:', error);
    }
  };

  const handleDateClick = async (day) => {
    const date = `${year}-${String(monthNum).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const currentStatus = attendance[date] || 'no_class';
    const currentIndex = STATUSES.indexOf(currentStatus);
    const nextIndex = (currentIndex + 1) % STATUSES.length;
    const newStatus = STATUSES[nextIndex];

    try {
      // Replaced apiRequest with fetch
      const response = await fetch('/api/attendance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          subjectId,
          date,
          status: newStatus
        })
      });
      if (response.ok) {
        setAttendance({ ...attendance, [date]: newStatus });
        if (onStatusChange) onStatusChange();
      }
    } catch (error) {
      console.error('Error updating attendance:', error);
    }
  };

  const getStatusColor = (date) => {
    const status = attendance[date];
    return status ? STATUS_COLORS[status] : 'transparent';
  };

  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const date = `${year}-${String(monthNum).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const status = attendance[date];
    days.push(
      <div
        key={day}
        className="calendar-day"
        onClick={() => handleDateClick(day)}
        style={{ backgroundColor: getStatusColor(date) }}
        title={status ? STATUS_LABELS[status] : 'No Class'}
      >
        <span className="day-number">{day}</span>
        {status && <span className="day-status">{status.charAt(0).toUpperCase()}</span>}
      </div>
    );
  }

  return (
    <div className="calendar-view">
      <div className="calendar-grid">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="calendar-weekday">{day}</div>
        ))}
        {days}
      </div>
      <div className="calendar-legend">
        {STATUSES.map(status => (
          <div key={status} className="legend-item">
            <div
              className="legend-color"
              style={{ backgroundColor: STATUS_COLORS[status] }}
            ></div>
            <span className="legend-label">{STATUS_LABELS[status]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CalendarView;