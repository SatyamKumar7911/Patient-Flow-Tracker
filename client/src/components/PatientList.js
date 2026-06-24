import React, { useState } from 'react';
import './PatientList.css';

function PatientList({ patients, loading }) {
  const [sortBy, setSortBy] = useState('visitDate');

  const getStatusIcon = (status) => {
    switch (status) {
      case 'REGISTERED':
        return '📝';
      case 'IN_CONSULTATION':
        return '👨‍⚕️';
      case 'DISCHARGED':
        return '✅';
      default:
        return '❓';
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

  const getSortedPatients = () => {
    const sorted = [...patients];

    if (sortBy === 'name') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'status') {
      const statusOrder = { REGISTERED: 1, IN_CONSULTATION: 2, DISCHARGED: 3 };
      sorted.sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);
    } else {
      sorted.sort((a, b) => new Date(b.visitDate) - new Date(a.visitDate));
    }

    return sorted;
  };

  const sortedPatients = getSortedPatients();

  return (
    <div className="patient-list-container">
      <div className="patient-list-header">
        <h2>📋 All Patients</h2>
        <div className="sort-controls">
          <label htmlFor="sortBy">Sort by:</label>
          <select
            id="sortBy"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="visitDate">Visit Date (Newest)</option>
            <option value="name">Patient Name</option>
            <option value="status">Status</option>
          </select>
        </div>
      </div>

      <div className="patient-count">
        Total: <strong>{patients.length}</strong> patient(s)
      </div>

      {loading ? (
        <div className="loading-message">Loading patients...</div>
      ) : patients.length === 0 ? (
        <div className="empty-message">
          <p>No patients found. Start by registering a new patient.</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="patients-table">
            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Name</th>
                <th>Doctor Assigned</th>
                <th>Status</th>
                <th>Visit Date</th>
              </tr>
            </thead>
            <tbody>
              {sortedPatients.map((patient) => (
                <tr key={patient.patientId} className={`status-${patient.status.toLowerCase()}`}>
                  <td className="patient-id">
                    <span className="id-badge">{patient.patientId}</span>
                  </td>
                  <td className="patient-name">{patient.name}</td>
                  <td className="doctor-name">Dr. {patient.doctorAssigned}</td>
                  <td>
                    <span className={`status-badge status-${patient.status.toLowerCase()}`}>
                      {getStatusIcon(patient.status)}
                      <span>{patient.status}</span>
                    </span>
                  </td>
                  <td className="visit-date">{formatDate(patient.visitDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default PatientList;
