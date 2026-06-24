import React from 'react';
import './Dashboard.css';

function Dashboard({ patients, summary }) {
  if (!summary) {
    return <div className="dashboard-loading">Loading summary...</div>;
  }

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

  return (
    <div className="dashboard">
      <h2>Dashboard Overview</h2>

      <div className="stats-grid">
        <div className="stat-card registered">
          <div className="stat-icon">📝</div>
          <div className="stat-content">
            <h3>Registered Today</h3>
            <p className="stat-number">{summary.totalPatientsToday}</p>
          </div>
        </div>

        <div className="stat-card consultation">
          <div className="stat-icon">👨‍⚕️</div>
          <div className="stat-content">
            <h3>In Consultation</h3>
            <p className="stat-number">{summary.inConsultation}</p>
          </div>
        </div>

        <div className="stat-card discharged">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Discharged Today</h3>
            <p className="stat-number">{summary.dischargedCount}</p>
          </div>
        </div>

        <div className="stat-card total">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Total Patients</h3>
            <p className="stat-number">{patients.length}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-section">
        <h3>Status Distribution</h3>
        <div className="status-distribution">
          <div className="dist-item">
            <span className="dist-label">Registered</span>
            <div className="dist-bar">
              <div
                className="dist-fill registered-fill"
                style={{
                  width: `${
                    patients.length > 0
                      ? (summary.registered / patients.length) * 100
                      : 0
                  }%`
                }}
              ></div>
            </div>
            <span className="dist-count">{summary.registered}</span>
          </div>

          <div className="dist-item">
            <span className="dist-label">In Consultation</span>
            <div className="dist-bar">
              <div
                className="dist-fill consultation-fill"
                style={{
                  width: `${
                    patients.length > 0
                      ? (summary.inConsultation / patients.length) * 100
                      : 0
                  }%`
                }}
              ></div>
            </div>
            <span className="dist-count">{summary.inConsultation}</span>
          </div>

          <div className="dist-item">
            <span className="dist-label">Discharged</span>
            <div className="dist-bar">
              <div
                className="dist-fill discharged-fill"
                style={{
                  width: `${
                    patients.length > 0
                      ? (summary.discharged / patients.length) * 100
                      : 0
                  }%`
                }}
              ></div>
            </div>
            <span className="dist-count">{summary.discharged}</span>
          </div>
        </div>
      </div>

      <div className="dashboard-section">
        <h3>Recent Patients</h3>
        <div className="recent-patients">
          {patients.slice(0, 5).map((patient) => (
            <div key={patient.patientId} className="patient-item">
              <div className="patient-avatar">
                {patient.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </div>
              <div className="patient-info">
                <h4>{patient.name}</h4>
                <p>Dr. {patient.doctorAssigned}</p>
              </div>
              <div className={`status-badge status-${patient.status.toLowerCase()}`}>
                {getStatusIcon(patient.status)} {patient.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
