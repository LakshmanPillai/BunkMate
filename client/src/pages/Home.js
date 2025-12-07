import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="home-hero glass-panel">
        {/* Crossing Lines Animation */}
        <div className="crossing-lines">
          <div className="line-horizontal"></div>
          <div className="line-vertical"></div>
        </div>
        
        {/* Bouncing Circles Animation */}
        <div className="bouncing-circles">
          <div className="circle"></div>
          <div className="circle"></div>
          <div className="circle"></div>
          <div className="circle"></div>
        </div>
        
        <div className="hero-content">
          <h1 className="home-title">Welcome to BunkMate</h1>
          <p className="home-subtitle">Your Smart Attendance & Academic Companion</p>
        </div>
      </div>

      {/* How It Works Section */}
      <section className="how-it-works">
        <h2 className="section-title">How BunkMate Works</h2>
        
        <div className="info-cards-container">
          <div className="info-card glass-panel">
            <h3>Track Attendance Easily</h3>
            <p>Add subjects, mark attendance with one click, and stay on top of your progress.</p>
          </div>

          <div className="info-card glass-panel">
            <h3>Smart Timetable</h3>
            <p>Organize your week visually with a clean and simple drag-friendly timetable layout.</p>
          </div>

          <div className="info-card glass-panel">
            <h3>Powerful Analytics</h3>
            <p>Understand your attendance, risk zones, and required classes with clear insights.</p>
          </div>

          <div className="info-card glass-panel">
            <h3>Task Manager</h3>
            <p>Keep track of assignments and deadlines — all in one place.</p>
          </div>

          <div className="info-card glass-panel">
            <h3>Attendance Calculator</h3>
            <p>Check how many classes you can skip or must attend to reach your target.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;