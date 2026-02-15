/**
 * CRIME TRACK - MAIN JAVASCRIPT
 * Smart Crime Reporting System
 * 
 * This file contains shared utility functions and localStorage management
 */

// ===== INITIALIZATION =====
// Initialize localStorage structure if not present
(function initializeStorage() {
    if (!localStorage.getItem('crimeReports')) {
        localStorage.setItem('crimeReports', JSON.stringify([]));
    }
    if (!localStorage.getItem('emergencyAlerts')) {
        localStorage.setItem('emergencyAlerts', JSON.stringify([]));
    }
})();

// ===== LOCATION TO STATION MAPPING =====
/**
 * Maps geographic areas to their respective police stations
 * This is used for automatic routing of reports and emergency alerts
 */
const LOCATION_TO_STATION = {
    'Area A': 'Station 1',
    'Area B': 'Station 1',
    'Area C': 'Station 2',
    'Area D': 'Station 2',
    'Area E': 'Station 3',
    'Area F': 'Station 3'
};

// ===== UTILITY FUNCTIONS =====

/**
 * Generate unique Crime ID
 * Format: CR-{timestamp}
 */
function generateCrimeId() {
    return 'CR-' + Date.now();
}

/**
 * Generate unique Emergency ID
 * Format: EMG-{timestamp}
 */
function generateEmergencyId() {
    return 'EMG-' + Date.now();
}

/**
 * Get assigned station based on location
 * @param {string} location - Area location
 * @returns {string} Station name
 */
function getAssignedStation(location) {
    return LOCATION_TO_STATION[location] || 'Station 1';
}

/**
 * Generate 6-digit OTP
 * @returns {string} 6-digit OTP
 */
function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

/**
 * Validate mobile number (10 digits)
 * @param {string} mobile - Mobile number to validate
 * @returns {boolean} True if valid
 */
function validateMobile(mobile) {
    return /^\d{10}$/.test(mobile);
}

/**
 * Format date to readable string
 * @param {string|Date} date - Date to format
 * @returns {string} Formatted date
 */
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

/**
 * Format time to readable string
 * @param {string|Date} date - Date to format
 * @returns {string} Formatted time
 */
function formatTime(date) {
    return new Date(date).toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

/**
 * Format date and time together
 * @param {string|Date} date - Date to format
 * @returns {string} Formatted date and time
 */
function formatDateTime(date) {
    return new Date(date).toLocaleString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// ===== CRIME REPORTS MANAGEMENT =====

/**
 * Save crime report to localStorage
 * @param {Object} report - Report object
 * @returns {boolean} Success status
 */
function saveCrimeReport(report) {
    try {
        let reports = JSON.parse(localStorage.getItem('crimeReports') || '[]');
        reports.push(report);
        localStorage.setItem('crimeReports', JSON.stringify(reports));
        return true;
    } catch (error) {
        console.error('Error saving crime report:', error);
        return false;
    }
}

/**
 * Get all crime reports
 * @returns {Array} Array of crime reports
 */
function getAllCrimeReports() {
    try {
        return JSON.parse(localStorage.getItem('crimeReports') || '[]');
    } catch (error) {
        console.error('Error getting crime reports:', error);
        return [];
    }
}

/**
 * Get crime reports for a specific station
 * @param {string} station - Station name
 * @returns {Array} Array of crime reports
 */
function getStationReports(station) {
    const allReports = getAllCrimeReports();
    return allReports.filter(report => report.assignedStation === station);
}

/**
 * Get crime reports for a specific citizen
 * @param {string} mobile - Citizen mobile number
 * @returns {Array} Array of crime reports
 */
function getCitizenReports(mobile) {
    const allReports = getAllCrimeReports();
    return allReports.filter(report => report.citizenMobile === mobile);
}

/**
 * Update crime report status
 * @param {string} crimeId - Crime ID
 * @param {string} newStatus - New status
 * @returns {boolean} Success status
 */
function updateReportStatus(crimeId, newStatus) {
    try {
        let reports = getAllCrimeReports();
        const index = reports.findIndex(r => r.crimeId === crimeId);
        
        if (index !== -1) {
            reports[index].status = newStatus;
            reports[index].lastUpdated = new Date().toISOString();
            localStorage.setItem('crimeReports', JSON.stringify(reports));
            return true;
        }
        return false;
    } catch (error) {
        console.error('Error updating report status:', error);
        return false;
    }
}

/**
 * Sort reports by FCFS (First Come First Serve)
 * Oldest reports first
 * @param {Array} reports - Array of reports
 * @returns {Array} Sorted array
 */
function sortReportsByFCFS(reports) {
    return reports.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
}

/**
 * Sort reports by most recent
 * Newest reports first
 * @param {Array} reports - Array of reports
 * @returns {Array} Sorted array
 */
function sortReportsByRecent(reports) {
    return reports.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}

// ===== EMERGENCY ALERTS MANAGEMENT =====

/**
 * Save emergency alert to localStorage
 * @param {Object} alert - Alert object
 * @returns {boolean} Success status
 */
function saveEmergencyAlert(alert) {
    try {
        let alerts = JSON.parse(localStorage.getItem('emergencyAlerts') || '[]');
        alerts.push(alert);
        localStorage.setItem('emergencyAlerts', JSON.stringify(alerts));
        return true;
    } catch (error) {
        console.error('Error saving emergency alert:', error);
        return false;
    }
}

/**
 * Get all emergency alerts
 * @returns {Array} Array of emergency alerts
 */
function getAllEmergencyAlerts() {
    try {
        return JSON.parse(localStorage.getItem('emergencyAlerts') || '[]');
    } catch (error) {
        console.error('Error getting emergency alerts:', error);
        return [];
    }
}

/**
 * Get emergency alerts for a specific station
 * @param {string} station - Station name
 * @returns {Array} Array of emergency alerts
 */
function getStationEmergencies(station) {
    const allAlerts = getAllEmergencyAlerts();
    return allAlerts.filter(alert => alert.assignedStation === station);
}

/**
 * Update emergency alert status
 * @param {string} emergencyId - Emergency ID
 * @param {string} newStatus - New status
 * @returns {boolean} Success status
 */
function updateEmergencyStatus(emergencyId, newStatus) {
    try {
        let alerts = getAllEmergencyAlerts();
        const index = alerts.findIndex(a => a.id === emergencyId);
        
        if (index !== -1) {
            alerts[index].status = newStatus;
            alerts[index].resolvedAt = new Date().toISOString();
            localStorage.setItem('emergencyAlerts', JSON.stringify(alerts));
            return true;
        }
        return false;
    } catch (error) {
        console.error('Error updating emergency status:', error);
        return false;
    }
}

// ===== SESSION MANAGEMENT =====

/**
 * Check if user is logged in
 * @param {string} expectedRole - Expected user role (citizen/police)
 * @returns {boolean} True if logged in with correct role
 */
function isLoggedIn(expectedRole) {
    const userRole = sessionStorage.getItem('userRole');
    return userRole === expectedRole;
}

/**
 * Get current user session data
 * @returns {Object|null} Session data or null
 */
function getSessionData() {
    return {
        role: sessionStorage.getItem('userRole'),
        mobile: sessionStorage.getItem('userMobile'),
        station: sessionStorage.getItem('policeStation'),
        username: sessionStorage.getItem('policeUsername'),
        loginTime: sessionStorage.getItem('loginTime')
    };
}

/**
 * Clear session and redirect to login
 * @param {string} role - User role (citizen/police)
 */
function logout(role) {
    sessionStorage.clear();
    window.location.href = role === 'police' ? 'police-login.html' : 'index.html';
}

/**
 * Protect page - redirect if not logged in
 * @param {string} requiredRole - Required user role
 */
function protectPage(requiredRole) {
    if (!isLoggedIn(requiredRole)) {
        const redirectUrl = requiredRole === 'police' ? 'police-login.html' : 'citizen-login.html';
        window.location.href = redirectUrl;
    }
}

// ===== FILE HANDLING =====

/**
 * Get file extension
 * @param {string} filename - Filename
 * @returns {string} File extension
 */
function getFileExtension(filename) {
    return filename.split('.').pop().toLowerCase();
}

/**
 * Validate file type
 * @param {File} file - File object
 * @param {Array} allowedTypes - Array of allowed MIME types
 * @returns {boolean} True if valid
 */
function validateFileType(file, allowedTypes) {
    return allowedTypes.includes(file.type);
}

/**
 * Format file size
 * @param {number} bytes - Size in bytes
 * @returns {string} Formatted size
 */
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

// ===== NOTIFICATION SYSTEM =====

/**
 * Show notification toast
 * @param {string} message - Notification message
 * @param {string} type - Notification type (info/success/danger)
 * @param {number} duration - Duration in milliseconds
 */
function showNotification(message, type = 'info', duration = 3000) {
    // Remove existing notifications
    const existing = document.querySelectorAll('.notification');
    existing.forEach(el => el.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Hide and remove notification
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

/**
 * Show confirmation dialog
 * @param {string} message - Confirmation message
 * @returns {boolean} User confirmation
 */
function showConfirmation(message) {
    return confirm(message);
}

// ===== STATISTICS =====

/**
 * Get statistics for a police station
 * @param {string} station - Station name
 * @returns {Object} Statistics object
 */
function getStationStats(station) {
    const reports = getStationReports(station);
    const emergencies = getStationEmergencies(station);
    
    return {
        totalReports: reports.length,
        reportedCases: reports.filter(r => r.status === 'Reported').length,
        underInvestigation: reports.filter(r => r.status === 'Under Investigation').length,
        closedCases: reports.filter(r => r.status === 'Closed').length,
        activeEmergencies: emergencies.filter(e => e.status === 'Active').length,
        resolvedEmergencies: emergencies.filter(e => e.status === 'Resolved').length,
        totalEmergencies: emergencies.length
    };
}

// ===== DATA EXPORT (FOR DEMO PURPOSES) =====

/**
 * Export all data as JSON
 * @returns {Object} All stored data
 */
function exportAllData() {
    return {
        crimeReports: getAllCrimeReports(),
        emergencyAlerts: getAllEmergencyAlerts(),
        exportedAt: new Date().toISOString()
    };
}

/**
 * Clear all data (use with caution)
 */
function clearAllData() {
    if (showConfirmation('Are you sure you want to clear all data? This cannot be undone.')) {
        localStorage.removeItem('crimeReports');
        localStorage.removeItem('emergencyAlerts');
        sessionStorage.clear();
        showNotification('All data cleared successfully', 'success');
        window.location.href = 'index.html';
    }
}

// ===== DEMO DATA SEEDER (FOR TESTING) =====

/**
 * Seed demo data for testing
 * Creates sample reports and emergencies
 */
function seedDemoData() {
    const demoReports = [
        {
            crimeId: 'CR-' + (Date.now() - 86400000),
            timestamp: new Date(Date.now() - 86400000).toISOString(),
            status: 'Reported',
            fullName: 'Rajesh Kumar',
            citizenMobile: '9876543210',
            address: '123 MG Road, Area A',
            crimeTitle: 'Theft of Mobile Phone',
            crimeDescription: 'My phone was stolen while I was shopping at the market.',
            incidentDate: '2024-01-15',
            incidentTime: '14:30',
            location: 'Area A',
            suspectDetails: 'Unknown person, wearing black jacket',
            witnessDetails: 'Shop owner nearby',
            assignedStation: 'Station 1',
            evidence: { images: [], videos: [], audio: [], documents: [] }
        },
        {
            crimeId: 'CR-' + (Date.now() - 172800000),
            timestamp: new Date(Date.now() - 172800000).toISOString(),
            status: 'Under Investigation',
            fullName: 'Priya Sharma',
            citizenMobile: '9876543211',
            address: '456 Park Street, Area C',
            crimeTitle: 'Vehicle Vandalism',
            crimeDescription: 'Someone damaged my car parked outside my house.',
            incidentDate: '2024-01-14',
            incidentTime: '22:00',
            location: 'Area C',
            suspectDetails: 'Not identified',
            witnessDetails: 'Neighbor heard noise',
            assignedStation: 'Station 2',
            evidence: { images: ['car_damage.jpg'], videos: [], audio: [], documents: [] }
        }
    ];

    const demoEmergencies = [
        {
            id: 'EMG-' + (Date.now() - 3600000),
            type: 'EMERGENCY',
            citizenMobile: '9876543212',
            location: 'Area E',
            details: 'Suspicious activity near my home',
            assignedStation: 'Station 3',
            timestamp: new Date(Date.now() - 3600000).toISOString(),
            status: 'Active',
            priority: 'HIGH'
        }
    ];

    // Only seed if no data exists
    if (getAllCrimeReports().length === 0) {
        localStorage.setItem('crimeReports', JSON.stringify(demoReports));
        console.log('Demo crime reports seeded');
    }

    if (getAllEmergencyAlerts().length === 0) {
        localStorage.setItem('emergencyAlerts', JSON.stringify(demoEmergencies));
        console.log('Demo emergency alerts seeded');
    }
}

// ===== EXPORT FUNCTIONS FOR USE IN OTHER FILES =====
// These functions are available globally
window.CRIME_TRACK = {
    // Location mapping
    LOCATION_TO_STATION,
    
    // ID generators
    generateCrimeId,
    generateEmergencyId,
    generateOTP,
    
    // Validators
    validateMobile,
    
    // Formatters
    formatDate,
    formatTime,
    formatDateTime,
    formatFileSize,
    
    // Crime reports
    saveCrimeReport,
    getAllCrimeReports,
    getStationReports,
    getCitizenReports,
    updateReportStatus,
    sortReportsByFCFS,
    sortReportsByRecent,
    
    // Emergency alerts
    saveEmergencyAlert,
    getAllEmergencyAlerts,
    getStationEmergencies,
    updateEmergencyStatus,
    
    // Session management
    isLoggedIn,
    getSessionData,
    logout,
    protectPage,
    
    // File handling
    getFileExtension,
    validateFileType,
    
    // Notifications
    showNotification,
    showConfirmation,
    
    // Statistics
    getStationStats,
    getAssignedStation,
    
    // Data management
    exportAllData,
    clearAllData,
    seedDemoData
};

// Console message
console.log('%c CRIME TRACK ', 'background: #1e40af; color: white; font-weight: bold; padding: 4px 8px; border-radius: 4px;');
console.log('Smart Crime Reporting System - Frontend Implementation');
console.log('All localStorage operations are simulated for demonstration purposes.');
console.log('Available utility functions: window.CRIME_TRACK');

// Uncomment to seed demo data on first load
// seedDemoData();
