import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import PatientRegistry from './components/PatientRegistry';
import PatientList from './components/PatientList';
import Dashboard from './components/Dashboard';
import StatusUpdater from './components/StatusUpdater';
import SmartViews from './components/SmartViews';

function App() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [refresh, setRefresh] = useState(0);
  const [summary, setSummary] = useState(null);

  const API_BASE = 'http://localhost:5000/api';

  // Fetch all patients
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE}/patients`);
        setPatients(response.data.data);
        setError(null);
      } catch (err) {
        setError('Failed to load patients. Make sure the server is running on port 5000.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, [refresh]);

  // Fetch summary
  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const response = await axios.get(`${API_BASE}/summary`);
        setSummary(response.data.data);
      } catch (err) {
        console.error('Failed to fetch summary:', err);
      }
    };

    fetchSummary();
  }, [refresh]);

  const handlePatientRegistered = () => {
    setRefresh(prev => prev + 1);
  };

  const handleStatusUpdated = () => {
    setRefresh(prev => prev + 1);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>🏥 Patient Flow Tracker</h1>
          <p>Hospital Patient Journey Management System</p>
        </div>
      </header>

      {error && (
        <div className="error-banner">
          <p>{error}</p>
        </div>
      )}

      <nav className="tab-navigation">
        <button
          className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          📊 Dashboard
        </button>
        <button
          className={`tab-btn ${activeTab === 'register' ? 'active' : ''}`}
          onClick={() => setActiveTab('register')}
        >
          ➕ Register Patient
        </button>
        <button
          className={`tab-btn ${activeTab === 'list' ? 'active' : ''}`}
          onClick={() => setActiveTab('list')}
        >
          📋 All Patients
        </button>
        <button
          className={`tab-btn ${activeTab === 'update' ? 'active' : ''}`}
          onClick={() => setActiveTab('update')}
        >
          🔄 Update Status
        </button>
        <button
          className={`tab-btn ${activeTab === 'views' ? 'active' : ''}`}
          onClick={() => setActiveTab('views')}
        >
          👁️ Smart Views
        </button>
      </nav>

      <main className="main-content">
        {loading && activeTab === 'dashboard' ? (
          <div className="loading">Loading dashboard...</div>
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <Dashboard patients={patients} summary={summary} />
            )}
            {activeTab === 'register' && (
              <PatientRegistry onPatientRegistered={handlePatientRegistered} />
            )}
            {activeTab === 'list' && (
              <PatientList patients={patients} loading={loading} />
            )}
            {activeTab === 'update' && (
              <StatusUpdater
                patients={patients}
                onStatusUpdated={handleStatusUpdated}
              />
            )}
            {activeTab === 'views' && (
              <SmartViews />
            )}
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>Patient Flow Tracker v1.0 | Hospital Management System</p>
      </footer>
    </div>
  );
}

export default App;
