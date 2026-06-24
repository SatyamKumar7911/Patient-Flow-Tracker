// Patient Database - In-memory storage
class PatientDatabase {
  constructor() {
    this.patients = [];
  }

  // Validate patient data
  validatePatient(data) {
    const errors = [];
    
    if (!data.name || data.name.trim() === '') {
      errors.push('Patient name is required');
    }
    if (!data.doctorAssigned || data.doctorAssigned.trim() === '') {
      errors.push('Doctor name is required');
    }
    if (!data.status || !['REGISTERED', 'IN_CONSULTATION', 'DISCHARGED'].includes(data.status)) {
      errors.push('Invalid status. Must be one of: REGISTERED, IN_CONSULTATION, DISCHARGED');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Check if patient ID exists
  patientExists(patientId) {
    return this.patients.some(p => p.patientId === patientId);
  }

  // Register a new patient
  registerPatient(patientId, name, doctorAssigned) {
    if (this.patientExists(patientId)) {
      return {
        success: false,
        error: `Patient with ID ${patientId} already exists`
      };
    }

    const validation = this.validatePatient({
      name,
      doctorAssigned,
      status: 'REGISTERED'
    });

    if (!validation.isValid) {
      return {
        success: false,
        error: validation.errors.join(', ')
      };
    }

    const patient = {
      patientId,
      name,
      doctorAssigned,
      status: 'REGISTERED',
      visitDate: new Date().toISOString()
    };

    this.patients.push(patient);

    return {
      success: true,
      data: patient
    };
  }

  // Get all patients
  getAllPatients() {
    return this.patients;
  }

  // Get patient by ID
  getPatientById(patientId) {
    return this.patients.find(p => p.patientId === patientId);
  }

  // Update patient status with validation
  updatePatientStatus(patientId, newStatus) {
    const patient = this.getPatientById(patientId);

    if (!patient) {
      return {
        success: false,
        error: `Patient with ID ${patientId} not found`
      };
    }

    // Validate transition
    const validTransitions = {
      REGISTERED: ['IN_CONSULTATION', 'DISCHARGED'],
      IN_CONSULTATION: ['DISCHARGED', 'REGISTERED'],
      DISCHARGED: []
    };

    if (!validTransitions[patient.status].includes(newStatus)) {
      return {
        success: false,
        error: `Cannot transition from ${patient.status} to ${newStatus}`
      };
    }

    patient.status = newStatus;

    return {
      success: true,
      data: patient
    };
  }

  // Feature 3: Get patients currently in consultation
  getPatientsInConsultation() {
    return this.patients.filter(p => p.status === 'IN_CONSULTATION');
  }

  // Feature 3: Get patients registered today
  getPatientsRegisteredToday() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return this.patients.filter(p => {
      const visitDate = new Date(p.visitDate);
      visitDate.setHours(0, 0, 0, 0);
      return visitDate.getTime() === today.getTime();
    });
  }

  // Feature 5: Get summary
  getSummary() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const registeredToday = this.patients.filter(p => {
      const visitDate = new Date(p.visitDate);
      visitDate.setHours(0, 0, 0, 0);
      return visitDate.getTime() === today.getTime();
    });

    const dischargedToday = registeredToday.filter(p => p.status === 'DISCHARGED');

    return {
      totalPatientsToday: registeredToday.length,
      dischargedCount: dischargedToday.length,
      inConsultation: this.getPatientsInConsultation().length,
      registered: this.patients.filter(p => p.status === 'REGISTERED').length,
      discharged: this.patients.filter(p => p.status === 'DISCHARGED').length
    };
  }

  // Feature 5: Get sorted patients
  getPatientsSorted(sortBy = 'visitDate') {
    const sorted = [...this.patients];

    if (sortBy === 'visitDate') {
      sorted.sort((a, b) => new Date(b.visitDate) - new Date(a.visitDate));
    } else if (sortBy === 'name') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'status') {
      const statusOrder = { REGISTERED: 1, IN_CONSULTATION: 2, DISCHARGED: 3 };
      sorted.sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);
    }

    return sorted;
  }

  // Clear all patients (for testing)
  clearDatabase() {
    this.patients = [];
  }
}

module.exports = PatientDatabase;
