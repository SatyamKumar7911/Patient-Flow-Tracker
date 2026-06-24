import React, { useState } from 'react';
import axios from 'axios';
import './PatientRegistry.css';

function PatientRegistry({ onPatientRegistered }) {
  const [formData, setFormData] = useState({
    name: '',
    doctorAssigned: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const response = await axios.post(
        'http://localhost:5000/api/patients/register',
        formData
      );

      setMessage({
        type: 'success',
        text: `Patient ${response.data.data.name} registered successfully with ID: ${response.data.data.patientId}`
      });

      setFormData({
        name: '',
        doctorAssigned: ''
      });

      // Notify parent
      onPatientRegistered();

      // Clear message after 5 seconds
      setTimeout(() => setMessage(null), 5000);
    } catch (err) {
      setError({
        type: 'error',
        text: err.response?.data?.error || 'Failed to register patient'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="registry-container">
      <div className="registry-card">
        <h2>➕ Register New Patient</h2>

        {message && (
          <div className={`alert alert-${message.type}`}>
            {message.text}
          </div>
        )}

        {error && (
          <div className={`alert alert-${error.type}`}>
            {error.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="registry-form">
          <div className="form-group">
            <label htmlFor="name">Patient Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter patient full name"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="doctorAssigned">Assigned Doctor *</label>
            <input
              type="text"
              id="doctorAssigned"
              name="doctorAssigned"
              value={formData.doctorAssigned}
              onChange={handleChange}
              placeholder="Enter doctor name"
              required
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            {loading ? 'Registering...' : 'Register Patient'}
          </button>
        </form>

        <div className="form-info">
          <h3>ℹ️ Registration Details</h3>
          <ul>
            <li>Patient will be automatically assigned a unique ID</li>
            <li>Initial status will be: <strong>REGISTERED</strong></li>
            <li>Visit date will be automatically set to current date/time</li>
            <li>All fields marked with * are required</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default PatientRegistry;
