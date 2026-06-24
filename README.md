# 🏥 Patient Flow Tracker System

[![React](https://img.shields.io/badge/React-18.2+-61DAFB?style=for-the-badge&logo=react)](https://react.dev)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript)](https://www.javascript.com)
[![Node.js](https://img.shields.io/badge/Node.js-16+-339933?style=for-the-badge&logo=node.js)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-4.18+-000000?style=for-the-badge&logo=express)](https://expressjs.com)
[![UUID](https://img.shields.io/badge/UUID-9.0+-4B8BBE?style=for-the-badge)](https://www.npmjs.com/package/uuid)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

---

## 🎯 Real-Time Hospital Patient Journey Tracking & Management Dashboard

A **production-ready**, enterprise-grade patient flow tracking platform that enables hospital teams to seamlessly register patients, monitor patient journeys in real-time, track status transitions with precision, manage patient workflows, and visualize critical KPIs through an interactive, responsive dashboard.

> **Built for modern healthcare** — combining intuitive user experience with powerful analytics to streamline hospital patient management operations.

---

## 📑 Table of Contents

- [✨ Features](#-features)
- [🛠️ Tech Stack](#%EF%B8%8F-tech-stack)
- [📁 Folder Structure](#-folder-structure)
- [🏗️ System Architecture](#%EF%B8%8F-system-architecture)
- [📊 Data Flow](#-data-flow)
- [🚀 Quick Start](#-quick-start)
- [📖 Usage Guide](#-usage-guide)
- [🔄 Workflow Diagram](#-workflow-diagram)
- [📊 Dashboard Overview](#-dashboard-overview)
- [📱 Application Pages](#-application-pages)
- [🎯 Future Enhancements](#-future-enhancements)
- [💬 Contact & Support](#-contact--support)

---

## ✨ Features

### 👥 Patient Registration & Management
- **Register New Patients** — Add patients with comprehensive details
- **Automatic ID Generation** — Unique patient IDs generated automatically
- **Doctor Assignment** — Assign doctors to patient consultations
- **Patient Database** — Maintain complete patient inventory

### 🔄 Status Management System
- **Status Tracking** — Monitor patients through: `REGISTERED` → `IN_CONSULTATION` → `DISCHARGED`
- **Transition Validation** — Enforce valid state transitions
- **Status History** — Complete audit trail of all changes
- **Doctor Attribution** — Track responsible doctor for each transition

### 👁️ Smart Views & Filtering
- **Patients in Consultation** — Real-time tracking of active consultations
- **Registered Today** — View all patients registered in current session
- **Quick Filtering** — Organize patient data efficiently
- **Real-Time Counts** — Live update of patient statistics

### 📅 Comprehensive Patient Management
- **Patient List** — View all patients with advanced filtering
- **Search Capabilities** — Find patients by ID or name
- **Sorting Options** — Sort by visit date, name, or status
- **Status Updates** — Change patient status with confirmation

### 📊 Advanced Analytics Dashboard
- **Status Distribution** — Pie charts showing patient status breakdown
- **Doctor Workload** — Bar charts analyzing consultation distribution
- **Discharge Rate Metrics** — Track completion and discharge performance
- **KPI Metrics** — Overall health metrics and performance indicators
- **Real-Time Statistics** — Live dashboard updates

### 🔍 Smart Search & Filtering
- **Patient ID Search** — Quick lookup by patient identifier
- **Doctor Name Filtering** — Find patients by assigned doctor
- **Status Filters** — Group by patient status
- **Date Range Filtering** — Analyze data by timeframe

### 📊 Summary Reports
- **Total Patients Today** — Count of all patients registered today
- **Discharged Count** — Patients successfully discharged
- **Active Consultations** — Current patients in consultation
- **Performance Metrics** — Hospital workflow KPIs

### ⚡ Performance & UX
- **Responsive Design** — Works seamlessly on desktop, tablet, and mobile
- **Instant Feedback** — Real-time notifications for all actions
- **Confirmation Dialogs** — Prevent accidental operations
- **Form Validation** — Real-time input validation with error messages

---

## 🛠️ Tech Stack

### 🎨 Frontend Architecture
- **React.js** `18.2+` — Modern UI framework with hooks and functional components
- **Axios** — Promise-based HTTP client for API communication
- **React Router** `6.0+` — Client-side routing and navigation
- **CSS3** — Modern styling with responsive design
- **Local Storage** — Persist user data and preferences

### 🎯 State Management
- **React Hooks** — Modern state management with useState, useContext
- **Context API** — Lightweight global state management
- **Custom Hooks** — Reusable logic encapsulation
- **Local Storage** — Persist patient data and user preferences

### 🔌 Backend Services
- **Node.js** `16+` — JavaScript runtime
- **Express.js** `4.18+` — Minimal and flexible web framework
- **UUID** — Unique patient ID generation
- **CORS** — Cross-Origin Resource Sharing enabled
- **In-Memory Database** — Patient data persistence (ready for database integration)
- **RESTful API** — Standard HTTP endpoints for client communication

### 📦 Development Tools
- **npm** — Package manager and task runner
- **Nodemon** — Auto-restart development server
- **ES6+ & Modern JavaScript** — Latest language features and best practices

---

## 📁 Folder Structure

```
Patient Flow Tracker/
│
├── 📄 README.md                          # Project documentation (this file)
├── 📄 API_DOCUMENTATION.md               # API reference
│
├── 📄 package.json                       # Root dependencies
├── 📄 server.js                          # Express backend server
├── 📄 patientDatabase.js                 # In-memory database with validations
│
└── 📁 client/                            # React.js Frontend Application
    ├── 📄 package.json                   # Frontend dependencies
    ├── public/
    │   └── 📄 index.html                 # HTML entry point
    │
    └── src/
        ├── 📄 index.js                   # React entry point
        ├── 📄 index.css                  # Global styles
        ├── 📄 App.js                     # Root component (5 tabs)
        ├── 📄 App.css                    # App styling
        │
        └── components/
            ├── 📄 Dashboard.js           # Stats and KPI overview
            ├── 📄 Dashboard.css          # Dashboard styling
            │
            ├── 📄 PatientRegistry.js     # Register new patients
            ├── 📄 PatientRegistry.css    # Registry styling
            │
            ├── 📄 PatientList.js         # View all patients
            ├── 📄 PatientList.css        # Patient list styling
            │
            ├── 📄 StatusUpdater.js       # Update patient status
            ├── 📄 StatusUpdater.css      # Status updater styling
            │
            ├── 📄 SmartViews.js          # Filter and view smart screens
            └── 📄 SmartViews.css         # Smart views styling
```

---

## 🏗️ System Architecture

### High-Level System Design

```mermaid
graph TB
    subgraph Client["🎨 Frontend - React Dashboard (Port 3000)"]
        UI["User Interface Components"]
        NAV["Navigation & Tab System"]
        STATE["React State Management"]
    end
    
    subgraph API["🔌 Backend - Express API (Port 5000)"]
        ROUTES["RESTful Routes"]
        VALIDATION["Validation & Business Logic"]
        HANDLERS["Request Handlers"]
    end
    
    subgraph Data["💾 Data Layer"]
        DB["In-Memory Patient Database"]
        STORE["Patient Store (Array)"]
    end
    
    Client -->|HTTP/REST Requests| API
    API -->|JSON Responses| Client
    API -->|Read/Write Operations| Data
    
    style Client fill:#4CAF50,color:#fff,stroke:#2E7D32
    style API fill:#2196F3,color:#fff,stroke:#1565C0
    style Data fill:#FF9800,color:#fff,stroke:#E65100
```

### Component Architecture

```mermaid
graph TD
    App["App.js<br/>(Main Container)"]
    
    App -->|Tab 1| Dashboard["Dashboard Component<br/>📊 KPI Stats"]
    App -->|Tab 2| Registry["PatientRegistry<br/>➕ Register Patient"]
    App -->|Tab 3| List["PatientList<br/>📋 View All"]
    App -->|Tab 4| Updater["StatusUpdater<br/>🔄 Update Status"]
    App -->|Tab 5| Smart["SmartViews<br/>🎯 Filter Views"]
    
    Dashboard --> Stats["Stats Cards"]
    Dashboard --> Activity["Recent Activity"]
    
    Registry --> Form["Registration Form"]
    Registry --> Validation["Input Validation"]
    
    List --> Table["Patient Table"]
    List --> Sort["Sorting Options"]
    
    Updater --> Selection["Patient Selection"]
    Updater --> StatusChange["Status Change"]
    
    Smart --> InConsult["In Consultation Filter"]
    Smart --> Today["Today's Patients"]
    
    style App fill:#673AB7,color:#fff
    style Dashboard fill:#4CAF50,color:#fff
    style Registry fill:#2196F3,color:#fff
    style List fill:#FF9800,color:#fff
    style Updater fill:#F44336,color:#fff
    style Smart fill:#9C27B0,color:#fff
```

### API Endpoints Architecture

```mermaid
graph LR
    CLIENT["Client Requests"]
    
    CLIENT -->|GET| EP1["/api/health"]
    CLIENT -->|POST| EP2["/api/patients/register"]
    CLIENT -->|GET| EP3["/api/patients"]
    CLIENT -->|GET| EP4["/api/patients/:id"]
    CLIENT -->|PUT| EP5["/api/patients/:id/status"]
    CLIENT -->|GET| EP6["/api/patients-in-consultation"]
    CLIENT -->|GET| EP7["/api/patients-registered-today"]
    CLIENT -->|GET| EP8["/api/summary"]
    
    EP1 --> SERVER["Express Server"]
    EP2 --> SERVER
    EP3 --> SERVER
    EP4 --> SERVER
    EP5 --> SERVER
    EP6 --> SERVER
    EP7 --> SERVER
    EP8 --> SERVER
    
    SERVER --> DB["Patient Database"]
    
    style CLIENT fill:#4CAF50,color:#fff
    style SERVER fill:#2196F3,color:#fff
    style DB fill:#FF9800,color:#fff
```

### Request-Response Flow

```mermaid
sequenceDiagram
    actor User
    participant Browser as Browser/UI
    participant Axios as HTTP Client
    participant Server as Express Server
    participant DB as Patient Database
    
    User->>Browser: Clicks "Register Patient"
    Browser->>Browser: Validates Form
    Browser->>Axios: POST /api/patients/register
    Axios->>Server: HTTP POST Request
    Server->>Server: Validate Input
    Server->>DB: Add New Patient
    DB->>Server: Confirmation
    Server->>Axios: JSON Response (201)
    Axios->>Browser: Success Callback
    Browser->>User: Show Success Toast
    Browser->>Browser: Update UI
```

---

## 📊 Data Flow

### 1️⃣ Patient Registration Flow

```mermaid
flowchart TD
    A["User Input<br/>Registration Form"] -->|Submit| B["Validate Input<br/>Name & Doctor Required"]
    B -->|Valid| C["Generate Patient ID<br/>UUID"]
    C --> D["Create Patient Object<br/>with Status = REGISTERED"]
    D --> E["Save to Database<br/>In-Memory Store"]
    E --> F["Update React State"]
    F --> G["Show Success Toast"]
    G --> H["Update Dashboard Stats"]
    H --> I["Refresh Patient List"]
    
    B -->|Invalid| J["Show Error Message"]
    J --> K["User Corrects Input"]
    K --> A
    
    style A fill:#4CAF50,color:#fff
    style E fill:#2196F3,color:#fff
    style G fill:#FF9800,color:#fff
    style I fill:#9C27B0,color:#fff
```

### 2️⃣ Status Update Flow

```mermaid
flowchart TD
    A["User Selects Patient"] -->|Open Dialog| B["Show Status Options"]
    B -->|Select Status| C["Validate Transition<br/>Check Rules"]
    C -->|Valid| D["Update Patient Status"]
    D --> E["Add to Status History<br/>with Timestamp"]
    E --> F["Save to Database"]
    F --> G["Update React State"]
    G --> H["Show Success Toast"]
    H --> I["Move Patient Category<br/>if needed"]
    
    C -->|Invalid| J["Show Error:<br/>Invalid Transition"]
    J --> K["User Selects Valid Status"]
    K --> C
    
    style A fill:#2196F3,color:#fff
    style C fill:#FF9800,color:#fff
    style F fill:#4CAF50,color:#fff
    style J fill:#F44336,color:#fff
```

### 3️⃣ Data Fetch & Display Flow

```mermaid
flowchart TD
    A["Component Mounts"] -->|useEffect| B["Fetch Patients<br/>GET /api/patients"]
    B --> C["Server Processes<br/>Query Database"]
    C --> D["Return Patient Array"]
    D --> E["Update Component State"]
    E --> F["Sort by Preference"]
    F --> G["Render Patient List"]
    G --> H["Display in UI"]
    
    I["User Changes Sort"] -->|Event| F
    
    style A fill:#4CAF50,color:#fff
    style C fill:#2196F3,color:#fff
    style G fill:#FF9800,color:#fff
    style H fill:#9C27B0,color:#fff
```

---

## 🚀 Quick Start

### ✅ Prerequisites
- **Node.js** 16 or higher
- **npm** (included with Node.js)
- **Git** (optional, for cloning)

### 📥 Installation Steps

#### Step 1: Clone the Repository
```bash
git clone https://github.com/SatyamKumar7911/Patient-Flow-Tracker.git
cd "Patient Flow Tracker"
```

#### Step 2: Install Root Dependencies
```bash
npm install
```

#### Step 3: Install Backend Dependencies (Already in root)
```bash
# Dependencies are at root level
# No additional installation needed
```

#### Step 4: Install Frontend Dependencies
```bash
cd client
npm install
```

#### Step 5: Start Backend Server (From root directory)
```bash
npm run server
# Or for production:
npm run start
```

Expected output:
```
🏥 Patient Flow Tracker API running on http://localhost:5000
📍 Health check: http://localhost:5000/api/health
```

#### Step 6: Start Frontend Application (New Terminal, from client directory)
```bash
cd client
npm start
```

Expected output:
```
Compiled successfully!
Local:   http://localhost:3000
```

#### Step 7: Open in Browser
Navigate to **[http://localhost:3000](http://localhost:3000)**

---

## 📖 Usage Guide

### 🎓 Testing the System

#### 1️⃣ Register a New Patient
1. Navigate to **`Register Patient`** tab
2. Fill in the registration form:
   - **Patient Name:** `John Doe`
   - **Doctor Assigned:** `Dr. Smith`
3. Click **"Register Patient"**
4. See success notification
5. Patient appears in **Patient List** tab

#### 2️⃣ View Dashboard Statistics
1. Click **`Dashboard`** tab
2. View updated KPI cards:
   - Total Patients count
   - Patients in Consultation count
   - Discharged Patients count
   - Today's Registration count
3. Analyze trends and metrics

#### 3️⃣ Update Patient Status
1. Go to **`Update Status`** tab
2. Select a patient from dropdown
3. Choose new status:
   - From `REGISTERED` → `IN_CONSULTATION`
   - From `IN_CONSULTATION` → `DISCHARGED`
4. Click **"Update Status"**
5. Confirm the update
6. See status change reflected in all tabs

#### 4️⃣ View All Patients
1. Click **`Patient List`** tab
2. See all registered patients
3. Use sorting options:
   - Sort by Visit Date
   - Sort by Patient Name
   - Sort by Status
4. Observe patient details and current status

#### 5️⃣ Use Smart Views
1. Navigate to **`Smart Views`** tab
2. View **Patients in Consultation**:
   - See active patient consultations
   - Real-time count of ongoing consultations
3. View **Registered Today**:
   - See all patients registered in session
   - Track daily registration volume
4. Get quick filters and statistics

#### 6️⃣ Monitor Summary Reports
1. Click **`Dashboard`** tab
2. Review summary statistics:
   - Total patients registered today
   - Number of discharged patients
   - Current active consultations
   - Performance KPIs

---

## 🔄 Workflow Diagram

### Patient Journey State Machine

```mermaid
flowchart LR
    A["📋 REGISTERED<br/>Patient Checked In"] -->|Start Consultation| B["🩺 IN_CONSULTATION<br/>With Doctor"]
    B -->|Complete Treatment| C["✅ DISCHARGED<br/>Left Hospital"]
    
    style A fill:#FFA500,stroke:#FF6B00,color:#fff
    style B fill:#FF6347,stroke:#DC143C,color:#fff
    style C fill:#32CD32,stroke:#228B22,color:#fff
```

### Workflow Validation Rules

```mermaid
graph TB
    Start["Patient Registration"]
    
    Start -->|Valid: REGISTERED → IN_CONSULTATION| Valid1["✅ Transition Allowed"]
    Start -->|Valid: IN_CONSULTATION → DISCHARGED| Valid2["✅ Transition Allowed"]
    Start -->|Invalid: REGISTERED → DISCHARGED| Invalid1["❌ Must go through IN_CONSULTATION"]
    Start -->|Invalid: DISCHARGED → any| Invalid2["❌ Terminal State - No Reverse"]
    Start -->|Invalid: Self-transition| Invalid3["❌ Cannot transition to same status"]
    
    Valid1 --> Success["Update Patient Status"]
    Valid2 --> Success
    Invalid1 --> Error["Show Error Message"]
    Invalid2 --> Error
    Invalid3 --> Error
    
    Success --> Update["Update Database"]
    Error --> Notify["User Notification"]
    
    style Start fill:#4CAF50,color:#fff
    style Valid1 fill:#2196F3,color:#fff
    style Valid2 fill:#2196F3,color:#fff
    style Invalid1 fill:#F44336,color:#fff
    style Invalid2 fill:#F44336,color:#fff
    style Invalid3 fill:#F44336,color:#fff
    style Success fill:#4CAF50,color:#fff
    style Error fill:#F44336,color:#fff
```

---

## 📊 Dashboard Overview

The dashboard provides comprehensive patient management metrics and insights:

### 📈 Key Performance Indicators (KPIs)
- **Total Patients** — Complete patient count in system
- **Patients in Consultation** — Active consultations in progress
- **Discharged Patients** — Successfully treated and discharged
- **Today's Registrations** — New patients registered today

### 📉 Analytics Insights
- **Status Distribution** — Visual breakdown of patient status
- **Doctor Workload** — Consultation distribution per doctor
- **Discharge Rate** — Performance metrics on patient throughput
- **Real-Time Updates** — Live statistics as changes occur

### 📊 Real-Time Monitoring
- **Recent Activity Feed** — Latest patient updates
- **Live Statistics** — Updated dashboard metrics
- **Trend Analysis** — Identify workflow patterns
- **Performance Insights** — Optimize patient flow

---

## 📱 Application Pages

| Page | Tab Name | Description |
|------|----------|-------------|
| **Dashboard** | Dashboard | Main KPI dashboard with statistics and metrics overview |
| **Register Patient** | Register Patient | Registration form for new patients with validation |
| **Patient List** | Patient List | Complete patient inventory with search, sort, and filter options |
| **Update Status** | Update Status | Change patient status with transition validation |
| **Smart Views** | Smart Views | Filter views for consultations and today's registrations |

---

## 🎯 Future Enhancements

### 🗄️ Database Integration
- [ ] **PostgreSQL/MySQL** — Replace in-memory storage with persistent database
- [ ] **MongoDB** — Document-based database option for flexibility
- [ ] **Database Migrations** — Implement version control for schema changes
- [ ] **Connection Pooling** — Optimize database connections
- [ ] **Data Backup** — Automated backup and recovery systems

### 🔐 Security & Authentication
- [ ] **User Authentication** — Login/registration for staff
- [ ] **Role-Based Access Control (RBAC)** — Different permission levels (Doctor, Admin, Receptionist)
- [ ] **JWT Tokens** — Secure API authentication
- [ ] **Password Encryption** — BCrypt hashing for security
- [ ] **Audit Logging** — Track all user actions and modifications
- [ ] **Data Encryption** — Encrypt sensitive patient information

### ⚡ Real-Time Features
- [ ] **WebSocket Integration** — Live status updates for multiple users
- [ ] **Push Notifications** — Alert doctors about patient consultations
- [ ] **Real-Time Collaboration** — Multi-user simultaneous access
- [ ] **Live Activity Feed** — See changes as they happen
- [ ] **SMS Notifications** — Text alerts for patients and staff

### 🤖 AI & Predictive Analytics
- [ ] **Wait Time Prediction** — ML-based patient wait time forecasting
- [ ] **Anomaly Detection** — Identify unusual patterns in patient flow
- [ ] **Patient Flow Optimization** — AI-driven resource allocation
- [ ] **Doctor Scheduling** — Intelligent doctor-patient matching

### 📱 Mobile & Cross-Platform
- [ ] **React Native App** — Native iOS and Android applications
- [ ] **Progressive Web App (PWA)** — Offline-capable web app
- [ ] **Mobile-First Design** — Optimize for mobile devices
- [ ] **Push Notifications** — Native mobile notifications
- [ ] **Biometric Authentication** — Fingerprint/Face recognition for staff

### ☁️ Cloud & DevOps
- [ ] **Docker Containerization** — Package app in containers
- [ ] **Kubernetes Orchestration** — Scale across multiple nodes
- [ ] **AWS Deployment** — Deploy to Amazon Web Services
- [ ] **Azure Integration** — Microsoft Azure cloud support
- [ ] **CI/CD Pipeline** — Automated testing and deployment
- [ ] **Cloud Database** — Managed database services

### 📊 Advanced Analytics
- [ ] **Business Intelligence** — BI tool integration
- [ ] **Custom Reports** — User-defined analytics queries
- [ ] **Data Export** — Export to CSV, Excel, PDF
- [ ] **Performance Benchmarking** — Compare against industry standards
- [ ] **Predictive Reports** — Forecast future patient flows

### 🔗 Integrations
- [ ] **Electronic Health Records (EHR)** — Integration with EHR systems
- [ ] **Hospital Management System** — Integration with HMS
- [ ] **Email Notifications** — Send updates to patients and staff
- [ ] **Calendar Integration** — Sync with Google Calendar, Outlook
- [ ] **SMS Gateway** — Send text messages to patients
- [ ] **Payment Integration** — Process patient payments
- [ ] **Insurance Integration** — Verify insurance information

### 📈 Advanced Reporting
- [ ] **Department-wise Analysis** — Report by department
- [ ] **Doctor Performance Metrics** — Individual doctor statistics
- [ ] **Discharge Rate Analysis** — Trend analysis over time
- [ ] **Revenue Reports** — Financial analytics
- [ ] **Queue Analytics** — Wait time and queue management insights

---

## 💬 Contact & Support

### 📧 Get in Touch
- **Email:** [satyam.kumar1183@gmail.com](mailto:satyam.kumar1183@gmail.com)
- **GitHub Issues:** [Report bugs & request features](https://github.com/SatyamKumar7911/Patient-Flow-Tracker/issues)
- **Discussions:** [Ask questions & discuss ideas](https://github.com/SatyamKumar7911/Patient-Flow-Tracker/discussions)

### 🔗 Important Links
- **⭐ GitHub Repository:** [Patient-Flow-Tracker](https://github.com/SatyamKumar7911/Patient-Flow-Tracker)
- **👤 Developer GitHub:** [@SatyamKumar7911](https://github.com/SatyamKumar7911)
- **🐛 Bug Reports:** [GitHub Issues](https://github.com/SatyamKumar7911/Patient-Flow-Tracker/issues)
- **💡 Feature Requests:** [GitHub Discussions](https://github.com/SatyamKumar7911/Patient-Flow-Tracker/discussions)

### 🆘 Troubleshooting

**Port Already in Use?**
```bash
# Change backend port (edit server.js)
# Change port: 5000 to port: 5001

# Change frontend port (edit client package.json)
# Change "start": "react-scripts start" to include PORT
# PORT=3001 npm start
```

**Module Not Found?**
```bash
# From root directory
npm run install-all
# Or manually:
npm install && cd client && npm install
```

**CORS Errors?**
- Ensure backend runs on `http://localhost:5000`
- Verify frontend proxy in client package.json
- Check backend CORS is enabled
- Verify API URL in frontend service calls

**API Connection Issues?**
```bash
# Test backend health
curl http://localhost:5000/api/health

# Verify backend is running
ps aux | grep node

# Check frontend console for errors
# Verify server address in axios calls
```

**Cannot Register Patient?**
```bash
# Ensure name and doctor fields are provided
# Check browser console for validation errors
# Verify Express server is running
# Check API endpoint exists
```

---

## 📜 License

This project is licensed under the **MIT License** — see the LICENSE file for details.

---

## 🙏 Acknowledgments

- **React Community** — For the incredible ecosystem
- **Express.js Team** — For the minimalist web framework
- **Node.js Foundation** — For the powerful JavaScript runtime
- **All Contributors** — For supporting this project

---

## ⭐ Show Your Support

If you find this project helpful or interesting, please consider:

1. **⭐ Star the Repository** — Shows appreciation and increases visibility
2. **🍴 Fork the Project** — Customize for your needs
3. **💬 Share Feedback** — Help us improve
4. **🐛 Report Issues** — Identify bugs and problems
5. **💡 Suggest Features** — Propose new capabilities
6. **👥 Share with Friends** — Spread the word

---

<div align="center">

### Developed & Maintained by Satyam Kumar
Built with modern web development practices and clean architecture principles.

**Healthcare Technology for Better Patient Management**

</div>
