import React, { useState } from 'react';
import axios from 'axios';
import './StatusUpdater.css';

function StatusUpdater({ patients, onStatusUpdated }) {
  const [selectedPatient, setSelectedPatient] = useState('');
  const [newStatus, setNewStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [selectedPatientData, setSelectedPatientData] = useState(null);

  const statusTransitions = {
    REGISTERED: ['IN_CONSULTATION', 'DISCHARGED'],
    IN_CONSULTATION: ['DISCHARGED', 'REGISTERED'],
    DISCHARGED: []
  };

  const handlePatientSelect = (e) => {
    const patientId = e.target.value;
    setSelectedPatient(patientId);
    setNewStatus('');
    
    const patient = patients.find(p => p.patientId === patientId);
    setSelectedPatientData(patient);
  };

  const handleStatusChange = (e) => {
    setNewStatus(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await axios.put(
        `http://localhost:5000/api/patients/${selectedPatient}/status`,
        { status: newStatus }
      );

      setMessage({
        type: 'success',
        text: `✅ Patient status updated: ${selectedPatientData.status} → ${newStatus}`
      });

      setSelectedPatient('');
      setNewStatus('');
      setSelectedPatientData(null);

      onStatusUpdated();

      setTimeout(() => setMessage(null), 5000);
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.error || 'Failed to update patient status'
      });
    } finally {
      setLoading(false);
    }
  };

  const availableTransitions = selectedPatientData
    ? statusTransitions[selectedPatientData.status]
    : [];

  return (
    <div className="status-updater-container">
      <div className="updater-card">
        <h2>🔄 Update Patient Status</h2>

        {message && (
          <div className={`alert alert-${message.type}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="updater-form">
          <div className="form-group">
            <label htmlFor="patient">Select Patient *</label>
            <select
              id="patient"
              value={selectedPatient}
              onChange={handlePatientSelect}
              required
              disabled={loading}
            >
              <option value="">-- Choose a patient --</option>
              {patients.map((patient) => (
                <option key={patient.patientId} value={patient.patientId}>
                  {patient.patientId} - {patient.name} ({patient.status})
                </option>
              ))}
            </select>
          </div>

          {selectedPatientData && (
            <div className="patient-details">
              <div className="detail-item">
                <span className="detail-label">Current Status:</span>
                <span className={`status-badge status-${selectedPatientData.status.toLowerCase()}`}>
                  {getStatusIcon(selectedPatientData.status)}
                  {selectedPatientData.status}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Assigned Doctor:</span>
                <span>Dr. {selectedPatientData.doctorAssigned}</span>
              </div>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="status">New Status *</label>
            {availableTransitions.length === 0 && selectedPatientData ? (
              <div className="no-transitions">
                ⚠️ Patient has been {selectedPatientData.status}. No further status changes allowed.
              </div>
            ) : (
              <select
                id="status"
                value={newStatus}
                onChange={handleStatusChange}
                required
                disabled={loading || availableTransitions.length === 0}
              >
                <option value="">-- Select new status --</option>
                {availableTransitions.map((status) => (
                  <option key={status} value={status}>
                    {getStatusIcon(status)} {status}
                  </option>
                ))}
              </select>
            )}
          </div>

          {availableTransitions.length > 0 && (
            <button
              type="submit"
              className="submit-btn"
              disabled={loading || !selectedPatient || !newStatus}
            >
              {loading ? 'Updating...' : 'Update Status'}
            </button>
          )}
        </form>

        <div className="transitions-guide">
          <h3>📊 Valid Status Transitions</h3>
          <div className="transition-item">
            <span className="from-status">REGISTERED</span>
            <span className="arrow">→</span>
            <span className="to-statuses">IN_CONSULTATION, DISCHARGED</span>
          </div>
          <div className="transition-item">
            <span className="from-status">IN_CONSULTATION</span>
            <span className="arrow">→</span>
            <span className="to-statuses">DISCHARGED, REGISTERED</span>
          </div>
          <div className="transition-item">
            <span className="from-status">DISCHARGED</span>
            <span className="arrow">→</span>
            <span className="to-statuses">❌ No transitions allowed</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function getStatusIcon(status) {
  switch (status) {
    case 'REGISTERED':
      return '📝 ';
    case 'IN_CONSULTATION':
      return '👨‍⚕️ ';
    case 'DISCHARGED':
      return '✅ ';
    default:
      return '❓ ';
  }
}

export default StatusUpdater;
