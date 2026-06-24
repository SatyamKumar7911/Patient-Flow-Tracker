import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './SmartViews.css';

function SmartViews() {
  const [inConsultation, setInConsultation] = useState([]);
  const [registeredToday, setRegisteredToday] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refresh, setRefresh] = useState(0);

  const API_BASE = 'http://localhost:5000/api';

  useEffect(() => {
    fetchSmartViews();
  }, [refresh]);

  const fetchSmartViews = async () => {
    try {
      setLoading(true);
      const [consultationRes, registeredRes] = await Promise.all([
        axios.get(`${API_BASE}/patients-in-consultation`),
        axios.get(`${API_BASE}/patients-registered-today`)
      ]);

      setInConsultation(consultationRes.data.data);
      setRegisteredToday(registeredRes.data.data);
      setError(null);
    } catch (err) {
      setError('Failed to load smart views');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const PatientCard = ({ patient }) => (
    <div className="patient-card">
      <div className="card-header">
        <div className="patient-avatar">
          {patient.name
            .split(' ')
            .map((n) => n[0])
            .join('')}
        </div>
        <div className="patient-meta">
          <h4>{patient.patientId}</h4>
          <p>{patient.name}</p>
        </div>
      </div>
      <div className="card-body">
        <div className="info-row">
          <span className="info-label">Doctor:</span>
          <span className="info-value">Dr. {patient.doctorAssigned}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Status:</span>
          <span className={`status-badge status-${patient.status.toLowerCase()}`}>
            {patient.status}
          </span>
        </div>
        <div className="info-row">
          <span className="info-label">Visit Date:</span>
          <span className="info-value">{formatDate(patient.visitDate)}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="smart-views-container">
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {loading ? (
        <div className="loading-message">Loading smart views...</div>
      ) : (
        <div className="views-grid">
          <div className="view-section">
            <div className="section-header">
              <h2>👨‍⚕️ Patients In Consultation</h2>
              <span className="count-badge">{inConsultation.length}</span>
              <button
                className="refresh-btn"
                onClick={() => setRefresh(prev => prev + 1)}
                title="Refresh"
              >
                🔄
              </button>
            </div>

            {inConsultation.length === 0 ? (
              <div className="empty-state">
                <p>No patients currently in consultation</p>
              </div>
            ) : (
              <div className="patients-grid">
                {inConsultation.map((patient) => (
                  <PatientCard key={patient.patientId} patient={patient} />
                ))}
              </div>
            )}
          </div>

          <div className="view-section">
            <div className="section-header">
              <h2>📝 Patients Registered Today</h2>
              <span className="count-badge">{registeredToday.length}</span>
              <button
                className="refresh-btn"
                onClick={() => setRefresh(prev => prev + 1)}
                title="Refresh"
              >
                🔄
              </button>
            </div>

            {registeredToday.length === 0 ? (
              <div className="empty-state">
                <p>No patients registered today</p>
              </div>
            ) : (
              <div className="patients-grid">
                {registeredToday.map((patient) => (
                  <PatientCard key={patient.patientId} patient={patient} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default SmartViews;
