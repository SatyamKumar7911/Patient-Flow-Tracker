const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');
const PatientDatabase = require('./patientDatabase');

const app = express();
const db = new PatientDatabase();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('client/build'));

// Initialize with sample data
function initializeSampleData() {
  db.registerPatient('P001', 'John Doe', 'Dr. Smith');
  db.registerPatient('P002', 'Jane Smith', 'Dr. Johnson');
  db.registerPatient('P003', 'Mike Johnson', 'Dr. Williams');
  
  // Move some to consultation
  db.updatePatientStatus('P001', 'IN_CONSULTATION');
  db.updatePatientStatus('P002', 'DISCHARGED');
}

// Initialize sample data
initializeSampleData();

// ============ FEATURE 0: SETUP ============
// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    message: 'Patient Flow Tracker API is running',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// ============ FEATURE 1: REGISTER PATIENT ============
// Register a new patient
app.post('/api/patients/register', (req, res) => {
  const { name, doctorAssigned } = req.body;
  
  if (!name || !doctorAssigned) {
    return res.status(400).json({
      success: false,
      error: 'Patient name and doctor assigned are required'
    });
  }

  const patientId = 'P' + String(db.patients.length + 1).padStart(3, '0');
  const result = db.registerPatient(patientId, name, doctorAssigned);

  if (!result.success) {
    return res.status(400).json(result);
  }

  res.status(201).json({
    success: true,
    message: 'Patient registered successfully',
    data: result.data
  });
});

// Get all patients
app.get('/api/patients', (req, res) => {
  const sortBy = req.query.sortBy || 'visitDate';
  const patients = db.getPatientsSorted(sortBy);

  res.json({
    success: true,
    count: patients.length,
    data: patients
  });
});

// Get single patient
app.get('/api/patients/:patientId', (req, res) => {
  const patient = db.getPatientById(req.params.patientId);

  if (!patient) {
    return res.status(404).json({
      success: false,
      error: `Patient with ID ${req.params.patientId} not found`
    });
  }

  res.json({
    success: true,
    data: patient
  });
});

// ============ FEATURE 2: UPDATE PATIENT STATUS ============
// Update patient status
app.put('/api/patients/:patientId/status', (req, res) => {
  const { status } = req.body;
  const { patientId } = req.params;

  if (!status) {
    return res.status(400).json({
      success: false,
      error: 'Status is required'
    });
  }

  const result = db.updatePatientStatus(patientId, status);

  if (!result.success) {
    return res.status(400).json(result);
  }

  res.json({
    success: true,
    message: `Patient status updated to ${status}`,
    data: result.data
  });
});

// ============ FEATURE 3: SMART VIEWS ============
// Get patients currently in consultation
app.get('/api/patients-in-consultation', (req, res) => {
  const patients = db.getPatientsInConsultation();

  res.json({
    success: true,
    count: patients.length,
    message: `${patients.length} patient(s) currently in consultation`,
    data: patients
  });
});

// Get patients registered today
app.get('/api/patients-registered-today', (req, res) => {
  const patients = db.getPatientsRegisteredToday();

  res.json({
    success: true,
    count: patients.length,
    message: `${patients.length} patient(s) registered today`,
    data: patients
  });
});

// ============ FEATURE 5: BONUS - SUMMARY & ANALYTICS ============
// Get summary and statistics
app.get('/api/summary', (req, res) => {
  const summary = db.getSummary();

  res.json({
    success: true,
    data: summary,
    timestamp: new Date().toISOString()
  });
});

// ============ ERROR HANDLING & UTILITIES ============
// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    path: req.path
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: err.message
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`
  ╔══════════════════════════════════════════════════════════╗
  ║     PATIENT FLOW TRACKER - Backend Server                ║
  ║     Running on http://localhost:${PORT}                ║
  ║     API Endpoints Available                               ║
  ╚══════════════════════════════════════════════════════════╝
  
  Health Check:
    GET /api/health
  
  Patient Management:
    POST   /api/patients/register
    GET    /api/patients
    GET    /api/patients/:patientId
    PUT    /api/patients/:patientId/status
  
  Smart Views:
    GET /api/patients-in-consultation
    GET /api/patients-registered-today
  
  Analytics:
    GET /api/summary
  `);
});

module.exports = app;
