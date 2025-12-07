import React from 'react';
import './StatsCard.css';

function StatsCard({ label, value, color }) {
  return (
    <div className="stats-card" style={{ borderLeftColor: color }}>
      <div className="stats-label">{label}</div>
      <div className="stats-value" style={{ color }}>{value}</div>
    </div>
  );
}

export default StatsCard;

