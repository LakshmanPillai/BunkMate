import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// Removed useAuth import
// Removed apiRequest import
import './Settings.css';

function Settings() {
  const navigate = useNavigate();
  // Removed user from useAuth
  const [settings, setSettings] = useState({
    targetAttendance: 75,
    theme: 'dark'
    // Removed showWeekends property
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSettings();
  }, []);

  useEffect(() => {
    applyTheme(settings.theme);
  }, [settings.theme]);

  const fetchSettings = async () => {
    try {
      // Replaced apiRequest with fetch
      const response = await fetch('/api/settings');
      if (response.ok) {
        const data = await response.json();
        // Remove showWeekends from settings
        const { showWeekends, ...filteredSettings } = data;
        setSettings(filteredSettings);
        applyTheme(filteredSettings.theme);
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyTheme = (theme) => {
    const body = document.body;
    if (theme === 'light') {
      body.classList.add('light');
    } else {
      body.classList.remove('light');
    }
  };

  const handleChange = (field, value) => {
    setSettings({ ...settings, [field]: value });
  };

  const handleSave = async () => {
    try {
      // Replaced apiRequest with fetch
      const response = await fetch('/api/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings)
      });
      if (response.ok) {
        alert('Settings saved successfully!');
      } else {
        alert('Failed to save settings');
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      alert('Failed to save settings');
    }
  };

  const handleReset = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to reset all data? This action cannot be undone!'
    );
    if (!confirmed) return;

    try {
      // Replaced apiRequest with fetch
      const response = await fetch('/api/reset', {
        method: 'POST'
      });
      if (response.ok) {
        alert('All data has been reset. Please refresh the page.');
        window.location.reload();
      } else {
        alert('Failed to reset data');
      }
    } catch (error) {
      console.error('Error resetting data:', error);
      alert('Failed to reset data');
    }
  };

  // Removed handleLogout function since we're removing authentication

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="settings-page">
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
      </div>

      <div className="settings-content">
        <div className="settings-section">
          <h2>Attendance Settings</h2>
          <div className="form-group">
            <label htmlFor="target-attendance">Target Attendance (%)</label>
            <input
              id="target-attendance"
              type="number"
              min="0"
              max="100"
              value={settings.targetAttendance}
              onChange={(e) => handleChange('targetAttendance', parseInt(e.target.value))}
              className="form-control"
            />
          </div>
        </div>

        <div className="settings-section">
          <h2>Appearance</h2>
          <div className="form-group">
            <label htmlFor="theme">Theme</label>
            <select
              id="theme"
              value={settings.theme}
              onChange={(e) => handleChange('theme', e.target.value)}
              className="form-control"
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </div>
        </div>

        <div className="settings-section">
          <h2>Data Management</h2>
          <button
            onClick={handleReset}
            className="btn btn-danger"
          >
            Reset All Data
          </button>
        </div>

        <div className="form-actions">
          <button
            onClick={handleSave}
            className="btn btn-primary"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;