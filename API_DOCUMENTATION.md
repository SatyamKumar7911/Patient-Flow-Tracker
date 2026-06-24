# 📡 API Documentation

Complete API reference for the Patient Flow Tracker system.

## Base URL
```
http://localhost:5000/api
```

## Authentication
No authentication required for this version.

---

## Endpoints Overview

### Health & System
- `GET /health` - Server health check

### Patient Management
- `POST /patients/register` - Register new patient
- `GET /patients` - Get all patients
- `GET /patients/:patientId` - Get single patient
- `PUT /patients/:patientId/status` - Update patient status

### Smart Views
- `GET /patients-in-consultation` - Get patients in consultation
- `GET /patients-registered-today` - Get patients registered today

### Analytics
- `GET /summary` - Get summary statistics

---

## Detailed Endpoints

### 1. Health Check
**GET** `/health`

Check if server is running and accessible.

#### Response (200 OK)
```json
{
  "message": "Patient Flow Tracker API is running",
  "version": "1.0.0",
  "timestamp": "2026-05-12T10:30:45.123Z"
}
```

---

### 2. Register Patient
**POST** `/patients/register`

Create a new patient record.

#### Request Headers
```
Content-Type: application/json
```

#### Request Body
```json
{
  "name": "John Doe",
  "doctorAssigned": "Dr. Smith"
}
```

#### Request Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| name | string | Yes | Patient's full name |
| doctorAssigned | string | Yes | Name of assigned doctor |

#### Response (201 Created)
```json
{
  "success": true,
  "message": "Patient registered successfully",
  "data": {
    "patientId": "P001",
    "name": "John Doe",
    "doctorAssigned": "Dr. Smith",
    "status": "REGISTERED",
    "visitDate": "2026-05-12T10:30:45.123Z"
  }
}
```

#### Response (400 Bad Request)
```json
{
  "success": false,
  "error": "Patient name and doctor assigned are required"
}
```

#### cURL Example
```bash
curl -X POST http://localhost:5000/api/patients/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "doctorAssigned": "Dr. Smith"
  }'
```

---

### 3. Get All Patients
**GET** `/patients`

Retrieve all patients in the system.

#### Query Parameters
| Parameter | Type | Default | Values |
|-----------|------|---------|--------|
| sortBy | string | visitDate | visitDate, name, status |

#### Response (200 OK)
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "patientId": "P001",
      "name": "John Doe",
      "doctorAssigned": "Dr. Smith",
      "status": "IN_CONSULTATION",
      "visitDate": "2026-05-12T09:15:00.000Z"
    },
    {
      "patientId": "P002",
      "name": "Jane Smith",
      "doctorAssigned": "Dr. Johnson",
      "status": "DISCHARGED",
      "visitDate": "2026-05-11T14:20:00.000Z"
    }
  ]
}
```

#### cURL Examples
```bash
# Get all patients (sorted by visit date, newest first)
curl http://localhost:5000/api/patients

# Sort by name
curl http://localhost:5000/api/patients?sortBy=name

# Sort by status
curl http://localhost:5000/api/patients?sortBy=status
```

---

### 4. Get Single Patient
**GET** `/patients/:patientId`

Retrieve details of a specific patient.

#### URL Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| patientId | string | Yes | Patient ID (e.g., P001) |

#### Response (200 OK)
```json
{
  "success": true,
  "data": {
    "patientId": "P001",
    "name": "John Doe",
    "doctorAssigned": "Dr. Smith",
    "status": "IN_CONSULTATION",
    "visitDate": "2026-05-12T09:15:00.000Z"
  }
}
```

#### Response (404 Not Found)
```json
{
  "success": false,
  "error": "Patient with ID P999 not found"
}
```

#### cURL Example
```bash
curl http://localhost:5000/api/patients/P001
```

---

### 5. Update Patient Status
**PUT** `/patients/:patientId/status`

Update a patient's status with validation.

#### URL Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| patientId | string | Yes | Patient ID (e.g., P001) |

#### Request Headers
```
Content-Type: application/json
```

#### Request Body
```json
{
  "status": "IN_CONSULTATION"
}
```

#### Request Parameters
| Parameter | Type | Required | Values |
|-----------|------|----------|--------|
| status | string | Yes | REGISTERED, IN_CONSULTATION, DISCHARGED |

#### Valid Status Transitions
```
REGISTERED          → IN_CONSULTATION, DISCHARGED
IN_CONSULTATION     → DISCHARGED, REGISTERED
DISCHARGED          → (no transitions allowed)
```

#### Response (200 OK)
```json
{
  "success": true,
  "message": "Patient status updated to IN_CONSULTATION",
  "data": {
    "patientId": "P001",
    "name": "John Doe",
    "doctorAssigned": "Dr. Smith",
    "status": "IN_CONSULTATION",
    "visitDate": "2026-05-12T09:15:00.000Z"
  }
}
```

#### Response (400 Bad Request - Invalid Transition)
```json
{
  "success": false,
  "error": "Cannot transition from DISCHARGED to REGISTERED"
}
```

#### Response (404 Not Found)
```json
{
  "success": false,
  "error": "Patient with ID P999 not found"
}
```

#### cURL Example
```bash
curl -X PUT http://localhost:5000/api/patients/P001/status \
  -H "Content-Type: application/json" \
  -d '{"status": "IN_CONSULTATION"}'
```

---

### 6. Get Patients In Consultation
**GET** `/patients-in-consultation`

Retrieve all patients currently in consultation.

#### Response (200 OK)
```json
{
  "success": true,
  "count": 2,
  "message": "2 patient(s) currently in consultation",
  "data": [
    {
      "patientId": "P001",
      "name": "John Doe",
      "doctorAssigned": "Dr. Smith",
      "status": "IN_CONSULTATION",
      "visitDate": "2026-05-12T09:15:00.000Z"
    }
  ]
}
```

#### cURL Example
```bash
curl http://localhost:5000/api/patients-in-consultation
```

---

### 7. Get Patients Registered Today
**GET** `/patients-registered-today`

Retrieve all patients registered on the current date.

#### Response (200 OK)
```json
{
  "success": true,
  "count": 3,
  "message": "3 patient(s) registered today",
  "data": [
    {
      "patientId": "P001",
      "name": "John Doe",
      "doctorAssigned": "Dr. Smith",
      "status": "IN_CONSULTATION",
      "visitDate": "2026-05-12T09:15:00.000Z"
    },
    {
      "patientId": "P002",
      "name": "Jane Smith",
      "doctorAssigned": "Dr. Johnson",
      "status": "REGISTERED",
      "visitDate": "2026-05-12T10:20:00.000Z"
    }
  ]
}
```

#### Note
- Date comparison is done in the local timezone
- Time component is ignored; only the date is considered

#### cURL Example
```bash
curl http://localhost:5000/api/patients-registered-today
```

---

### 8. Get Summary Statistics
**GET** `/summary`

Get summary statistics and analytics.

#### Response (200 OK)
```json
{
  "success": true,
  "data": {
    "totalPatientsToday": 3,
    "dischargedCount": 1,
    "inConsultation": 1,
    "registered": 1,
    "discharged": 1
  },
  "timestamp": "2026-05-12T10:30:45.123Z"
}
```

#### Response Fields
| Field | Type | Description |
|-------|------|-------------|
| totalPatientsToday | number | Patients registered today |
| dischargedCount | number | Patients discharged today |
| inConsultation | number | Patients currently in consultation (all time) |
| registered | number | Patients with REGISTERED status (all time) |
| discharged | number | Patients with DISCHARGED status (all time) |

#### cURL Example
```bash
curl http://localhost:5000/api/summary
```

---

## Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK - Request successful | GET, PUT success |
| 201 | Created - Resource created | POST success |
| 400 | Bad Request - Invalid input | Missing required fields |
| 404 | Not Found - Resource doesn't exist | Patient ID not found |
| 500 | Internal Server Error | Unexpected server error |

---

## Data Model

### Patient Object
```json
{
  "patientId": "P001",
  "name": "John Doe",
  "doctorAssigned": "Dr. Smith",
  "status": "REGISTERED",
  "visitDate": "2026-05-12T09:15:00.000Z"
}
```

### Patient Fields
| Field | Type | Description |
|-------|------|-------------|
| patientId | string | Unique identifier (auto-generated) |
| name | string | Patient's full name |
| doctorAssigned | string | Name of assigned doctor |
| status | string | Current status: REGISTERED, IN_CONSULTATION, DISCHARGED |
| visitDate | string | ISO 8601 timestamp of registration |

---

## Validation Rules

### Patient Registration
- **name**: Required, must be non-empty string
- **doctorAssigned**: Required, must be non-empty string
- **patientId**: Auto-generated, must be unique

### Status Updates
- **status**: Must be one of: REGISTERED, IN_CONSULTATION, DISCHARGED
- **transitions**: Must follow defined state machine rules

### Error Messages
- Missing required fields: "Patient name and doctor assigned are required"
- Invalid transition: "Cannot transition from {current} to {new}"
- Patient not found: "Patient with ID {id} not found"

---

## Rate Limiting
Not implemented in current version. For production, add rate limiting middleware.

---

## CORS
CORS is enabled for all origins. For production, restrict to specific domains:

```javascript
// In server.js
const corsOptions = {
  origin: 'https://yourdomain.com',
  credentials: true
};
app.use(cors(corsOptions));
```

---

## Testing with Postman

Import this collection into Postman:

1. Create new collection: "Patient Flow Tracker"
2. Add requests:
   - GET: Health Check
   - POST: Register Patient
   - GET: Get All Patients
   - GET: Get Single Patient
   - PUT: Update Status
   - GET: Patients In Consultation
   - GET: Patients Registered Today
   - GET: Summary

3. Use environment variable: `{{base_url}} = http://localhost:5000/api`

---

## Examples

### Complete Workflow
```bash
# 1. Check server health
curl http://localhost:5000/api/health

# 2. Register a patient
curl -X POST http://localhost:5000/api/patients/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice Brown","doctorAssigned":"Dr. Wilson"}'

# 3. Get all patients
curl http://localhost:5000/api/patients

# 4. Update patient status (assuming P001)
curl -X PUT http://localhost:5000/api/patients/P001/status \
  -H "Content-Type: application/json" \
  -d '{"status":"IN_CONSULTATION"}'

# 5. Get patients in consultation
curl http://localhost:5000/api/patients-in-consultation

# 6. Update to discharged
curl -X PUT http://localhost:5000/api/patients/P001/status \
  -H "Content-Type: application/json" \
  -d '{"status":"DISCHARGED"}'

# 7. Get summary
curl http://localhost:5000/api/summary
```

---

## Troubleshooting

### 404 on all endpoints
- Ensure server is running on port 5000
- Check URL format: `http://localhost:5000/api/...`

### 400 Bad Request
- Verify JSON format is correct
- Ensure all required fields are present
- Check Content-Type header is `application/json`

### Patient not found
- Verify patientId exists (check with GET /patients)
- Patient IDs are case-sensitive (P001 ≠ p001)

### Invalid status transition
- Check valid transitions table above
- Discharged patients cannot have status changed

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-05-12 | Initial release |

---

For more information, see the main README.md file.
