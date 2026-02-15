# CRIME TRACK - Smart Crime Reporting System

> **Final Year Engineering Project**  
> Complete Frontend System with Citizen, Police, and Admin Modules

---

## 📋 Project Overview

**CRIME TRACK** is a comprehensive web-based crime reporting system with three distinct modules:
1. **Citizen Module** - Report crimes and track cases
2. **Police Module** - Station-based case management  
3. **Admin Module** - System-wide control and oversight ✨ NEW

This is a **frontend-only implementation** using **HTML, CSS, and JavaScript** with localStorage simulation.

---

## 🚀 Quick Start

1. **Download all files** to a single folder
2. **Open `index.html`** in a modern web browser
3. **No server required!**

### Complete File Structure

```
crime-track/
├── index.html                  # Homepage (updated)
├── citizen-login.html          # Citizen authentication
├── citizen-dashboard.html      # Citizen dashboard
├── report.html                 # Crime report form
├── police-login.html          # Police authentication
├── police-dashboard.html      # Police dashboard
├── admin-login.html           # Admin authentication ✨ NEW
├── admin-dashboard.html       # Admin control panel ✨ NEW
├── style.css                  # Stylesheet (updated with admin styles)
├── script.js                  # Utility functions
└── README.md                  # Documentation
```

---

## 👤 Demo Credentials

### Citizen Login
- **Mobile:** Any 10-digit number (e.g., `9876543210`)
- **OTP:** Displayed on screen

### Police Login
| Station | Username | Password |
|---------|----------|----------|
| Station 1 | admin1 | password123 |
| Station 2 | admin2 | password123 |
| Station 3 | admin3 | password123 |

### Admin Login ✨ NEW
| Username | Password |
|----------|----------|
| **superadmin** | admin@2024 |
| admin | admin123 |
| systemadmin | system@2024 |

---

## 🎯 Admin Module Features

### System Control Authority

#### A) System Overview Dashboard
- Total Reports (all stations)
- Emergency Alerts (system-wide)
- Active Cases
- Closed Cases
- Police Stations count

#### B) All Reports View
- **View ALL reports from ALL stations**
- Complete citizen information
- FCFS ordering (oldest first)
- Advanced filters:
  - By station
  - By status
  - FCFS or Recent sorting

#### C) Report Management
- Update any report status
- Delete fake/spam reports
- View complete details
- System-level control

#### D) Station Management
- Monitor all stations
- View reports per station
- Enable/disable stations (simulation)
- Coverage area mapping

#### E) Emergency Monitoring
- System-wide emergency alerts
- HIGH PRIORITY display
- Mark as resolved
- Real-time tracking

#### F) Police Account Management
- View all police accounts
- Add new stations
- Edit credentials
- Delete accounts
- Stored in localStorage

---

## 🔐 Role-Based Access Control

### Access Restrictions
- **Citizens:** Can only access citizen module
- **Police:** Can only access police module (their station)
- **Admin:** Can only access admin module (all stations)

### Session Protection
```javascript
// Each module checks authentication
if (sessionStorage.getItem('userRole') !== 'admin') {
    window.location.href = 'admin-login.html';
}
```

---

## 📱 Admin Workflow

### 1. Login
1. Click **"Admin"** in navigation
2. Enter credentials (superadmin / admin@2024)
3. Access control panel

### 2. Monitor System
- View dashboard statistics
- Check recent reports
- Monitor station performance

### 3. Manage Reports
1. Navigate to "All Reports"
2. Filter by station/status
3. View details, update status
4. Delete fake reports

### 4. Handle Emergencies
1. Go to "Emergency Alerts"
2. View HIGH PRIORITY alerts
3. Check citizen contact
4. Mark as resolved

### 5. Manage Stations
- View station statistics
- Monitor coverage areas
- Enable/disable as needed

### 6. Manage Police Accounts
1. Open "Police Management"
2. View existing accounts
3. Add new stations
4. Edit or delete accounts

---

## 🧪 Testing Scenarios

### Scenario 1: Cross-Station Management
1. Create reports for Area A, C, E (different stations)
2. Login as admin
3. View all reports in "All Reports"
4. Verify FCFS ordering
5. Test filters

### Scenario 2: Delete Fake Report
1. Create fake report as citizen
2. Login as admin
3. View report → Click "Delete Report"
4. Confirm it's removed from system

### Scenario 3: Emergency Management
1. Trigger emergency as citizen (Area B)
2. Login as police (Station 1) - verify alert
3. Login as admin - verify same alert
4. Mark as resolved from admin panel

### Scenario 4: Add Police Station
1. Login as admin
2. Go to "Police Management"
3. Add "Station 4" (admin4/password123)
4. Verify in accounts list

---

## 💻 Technical Implementation

### Admin Authentication
```javascript
// Hardcoded credentials (would use backend in production)
const validAdminCredentials = [
    { username: 'superadmin', password: 'admin@2024' }
];

sessionStorage.setItem('userRole', 'admin');
```

### System-Wide Data Access
```javascript
// Admin sees ALL reports
const allReports = JSON.parse(localStorage.getItem('crimeReports') || '[]');

// Police see only their station
const stationReports = allReports.filter(r => r.assignedStation === myStation);
```

### FCFS Ordering
```javascript
// Sort by timestamp ascending (oldest first)
reports.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
```

### Delete Report
```javascript
function deleteReport(crimeId) {
    let reports = JSON.parse(localStorage.getItem('crimeReports') || '[]');
    reports = reports.filter(r => r.crimeId !== crimeId);
    localStorage.setItem('crimeReports', JSON.stringify(reports));
}
```

---

## 📊 Data Structure

### Police Accounts (New)
```javascript
{
    station: "Station 1",
    username: "admin1",
    password: "password123",
    areas: "Area A, Area B"
}
```

### localStorage Keys
- `crimeReports` - All crime reports
- `emergencyAlerts` - All emergency alerts
- `policeAccounts` - Police credentials ✨ NEW

---

## 🎨 Design Features

### Admin Theme
- **Darker Blue Gradient** - Distinguished from other modules
- **Executive Dashboard** - Professional control panel
- **Sidebar Navigation** - Easy feature access
- **Statistics Cards** - Quick overview
- **Data Tables** - Comprehensive views
- **Action Buttons** - Clear management controls

---

## 📞 Module Comparison

| Feature | Citizen | Police | Admin |
|---------|---------|--------|-------|
| View Reports | Own | Station | **All Stations** |
| File Reports | ✅ | ❌ | ❌ |
| Update Status | ❌ | Station | **All Reports** |
| Delete Reports | ❌ | ❌ | **✅ Yes** |
| Emergency Alerts | Create | View Station | **View All** |
| Manage Accounts | ❌ | ❌ | **✅ Yes** |
| System Stats | Personal | Station | **System-Wide** |

---

## 🎓 Project Highlights

### Complete System Features
✅ **3 Distinct Modules** - Citizen, Police, Admin  
✅ **Role-Based Access** - Session protection  
✅ **FCFS Algorithm** - Proper queue ordering  
✅ **Emergency System** - Priority alerts  
✅ **Auto-Routing** - Location-based assignment  
✅ **Full CRUD** - Complete data management  
✅ **Professional UI** - Modern, responsive  
✅ **No Dependencies** - Pure vanilla JS  

### Admin Module Additions ✨
✅ System overview dashboard  
✅ Cross-station report viewing  
✅ Report delete capability  
✅ Station management  
✅ Emergency monitoring  
✅ Police account CRUD  
✅ Advanced filtering  

---

## 🐛 Troubleshooting

### Admin Issues

**Can't login?**
- Use: superadmin / admin@2024
- Clear cache if needed

**Not seeing all reports?**
- Verify admin role in sessionStorage
- Check localStorage for reports

**Delete not working?**
- Must open report in modal
- Button in modal footer

### Reset System
Open browser console:
```javascript
localStorage.clear();
sessionStorage.clear();
location.reload();
```

---

## 🚀 Production Notes

For real deployment, admin would need:
- Secure backend authentication
- Password hashing
- Audit logging
- 2FA for admin access
- Database integration
- Encrypted communications

---

## ⭐ What's New

### Admin Module
✨ Complete system control panel  
✨ Manage reports across all stations  
✨ Police account management  
✨ System-wide monitoring  
✨ Professional admin dashboard  

### Maintains Original Features
✅ Citizen module unchanged  
✅ Police module unchanged  
✅ All existing functionality working  

---

**🚀 Ready for Viva!**

Open `index.html` → Click "Admin" → Login with superadmin/admin@2024

All three modules are fully functional and professional-quality.
