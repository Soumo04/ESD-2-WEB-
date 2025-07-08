// Enhanced Global Variables
let currentUser = null;
let userLocation = null;
let nearbyStations = [];
let emergencyContacts = [];
let locationWatchId = null;
let isTracking = false;
let isEmergencyMode = false;
let strangerDetectionActive = false;
let cameraStream = null;
let capturedPhotos = [];
let emergencyStartTime = null;

// Enhanced Configuration
const CONFIG = {
    emergencyNumber: '8777576366',
    locationUpdateInterval: 5000, // 5 seconds
    highAccuracyThreshold: 10, // meters
    photoInterval: 30000, // 30 seconds during emergency
    maxPhotos: 50,
    server: {
        baseUrl: 'https://your-server.com/api',
        endpoints: {
            emergency: '/emergency',
            photos: '/photos',
            location: '/location'
        }
    }
};

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeEnhancedApp();
    requestPermissions();
    setupAdvancedEventListeners();
    loadNearbyStations();
    initialize3DGlobe();
});

// Enhanced App Initialization
function initializeEnhancedApp() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForLoggedInUser();
    }
    
    loadEmergencyContacts();
    initializeLocationServices();
    checkDeviceCapabilities();
}

// Request Enhanced Permissions
async function requestPermissions() {
    try {
        // Request location permission
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                position => {
                    console.log('Location permission granted');
                    updateStatus('location', 'active', 'Enabled');
                },
                error => {
                    console.log('Location permission denied');
                    updateStatus('location', 'danger', 'Denied');
                }
            );
        }

        // Request camera permission
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ 
                    video: { facingMode: 'user' }, 
                    audio: false 
                });
                console.log('Camera permission granted');
                updateStatus('camera', 'active', 'Ready');
                
                // Store reference but don't display
                cameraStream = stream;
                const video = document.getElementById('hidden-camera');
                video.srcObject = stream;
                
                // Stop stream for now, will restart when needed
                stream.getTracks().forEach(track => track.stop());
            } catch (error) {
                console.log('Camera permission denied');
                updateStatus('camera', 'warning', 'Limited');
            }
        }
    } catch (error) {
        console.error('Permission request error:', error);
    }
}

// Enhanced Event Listeners
function setupAdvancedEventListeners() {
    // Emergency button with double-tap protection
    let emergencyClickCount = 0;
    document.querySelectorAll('.emergency-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            emergencyClickCount++;
            
            if (emergencyClickCount === 1) {
                setTimeout(() => {
                    if (emergencyClickCount === 1) {
                        confirmEmergencyAction();
                    } else {
                        triggerImmediateEmergency();
                    }
                    emergencyClickCount = 0;
                }, 300);
            }
        });
    });

    // Chat input
    document.getElementById('chatInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    function showLogin(type) {
    const modal=new bootstrap.Modal(document.getElementById('loginModal'));
    document.getElementById('loginModalTitle').textContent = type==='admin'?'Admin Login':'User Login';
    document.getElementById('loginForm').dataset.userType = type;
    modal.show();
}

function showRegister() { alert('Registration form opens here'); }

document.getElementById('loginForm').addEventListener('submit', e => {
    e.preventDefault();
    const email=document.getElementById('email').value,
          pw=document.getElementById('password').value,
          type=e.target.dataset.userType;
    if(email&&pw) {
        const user={ id:Date.now(),email,type,name:email.split('@')[0] };
        currentUser=user;
        localStorage.setItem('currentUser',JSON.stringify(user));
        updateUIForLoggedInUser();
        bootstrap.Modal.getInstance(document.getElementById('loginModal')).hide();
        showNotification(`Welcome, ${user.name}!`, 'success');
        if(type==='admin') showAdminDashboard();
    } else showNotification('Please fill all fields','error');
});

function updateUIForLoggedInUser() {
    if(!currentUser) return;
    const dd=document.getElementById('loginDropdown');
    dd.innerHTML=`<i class="fas fa-user me-1"></i>${currentUser.name}`;
    const menu=dd.nextElementSibling;
    menu.innerHTML=`<li><a class="dropdown-item" href="#" onclick="logout()"><i class="fas fa-sign-out-alt me-1"></i>Logout</a></li>`;
}

function logout() {
    localStorage.removeItem('currentUser');
    // Optionally, clear any other session-related data
    currentUser = null; // Clear the in-memory user object
    updateUIForLoggedOutUser(); // Update UI elements
    showNotification('Logged out successfully!', 'info');
    // Redirect to home or reload the page
    location.reload();
}

function updateUIForLoggedOutUser() {
    const dd = document.getElementById('loginDropdown');
    dd.innerHTML = '<i class="fas fa-user me-1"></i>Login';
    const menu = dd.nextElementSibling;
    menu.innerHTML = '' +
        '<li><a class="dropdown-item" href="#" onclick="showLogin(\'user\')">Public User</a></li>' +
        '<li><a class="dropdown-item" href="#" onclick="showLogin(\'admin\')">Admin</a></li>';

    // Hide admin dashboard if visible
    document.getElementById('admin-dashboard').classList.add('d-none');
    // Show main content sections
    document.querySelectorAll('main > section').forEach(s => {
        if (s.id !== 'admin-dashboard') {
            s.classList.remove('d-none');
        }
    });
}


function showAdminDashboard() {
    document.querySelectorAll('main>section').forEach(s=>s.classList.add('d-none'));
    document.getElementById('admin-dashboard').classList.remove('d-none');
    showAdminSection('users');
}

function showAdminSection(section) {
    document.querySelectorAll('.list-group-item').forEach(i=>i.classList.remove('active'));
    event.target.classList.add('active');
    const cnt=document.getElementById('admin-content');
    const htmlMap={
        users: getUserManagementHTML(),
        stations: getStationManagementHTML(),
        alerts: getAlertManagementHTML(),
        reports: getReportsHTML()
    };
    cnt.innerHTML=htmlMap[section];
}
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl + E for emergency
        if (e.ctrlKey && e.key === 'e') {
            e.preventDefault();
            triggerEmergency();
        }
        
        // Ctrl + T for tracking
        if (e.ctrlKey && e.key === 't') {
            e.preventDefault();
            toggleTracking();
        }
    });

    // Page visibility change detection
    document.addEventListener('visibilitychange', function() {
        if (document.hidden && isEmergencyMode) {
            // Continue emergency protocols in background
            maintainEmergencyMode();
        }
    });
}

// Enhanced Location Services
function initializeLocationServices() {
    if (!navigator.geolocation) {
        showNotification('Geolocation not supported by this browser', 'error');
        return;
    }

    // Get initial high-accuracy position
    getCurrentLocationHighAccuracy();
}

function getCurrentLocationHighAccuracy() {
    const options = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
    };

    navigator.geolocation.getCurrentPosition(
        position => {
            userLocation = {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                accuracy: position.coords.accuracy,
                timestamp: new Date().toISOString(),
                speed: position.coords.speed,
                heading: position.coords.heading
            };
            
            displayEnhancedLocation();
            findNearbyStations();
            updateGlobeLocation(userLocation.latitude, userLocation.longitude);
            
            if (isEmergencyMode) {
                transmitLocationToPolice();
            }
        },
        error => {
            console.error('High accuracy location error:', error);
            // Fall back to normal accuracy
            getCurrentLocationNormalAccuracy();
        },
        options
    );
}

function getCurrentLocationNormalAccuracy() {
    const options = {
        enableHighAccuracy: false,
        timeout: 5000,
        maximumAge: 60000
    };

    navigator.geolocation.getCurrentPosition(
        position => {
            userLocation = {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                accuracy: position.coords.accuracy,
                timestamp: new Date().toISOString()
            };
            
            displayEnhancedLocation();
        },
        error => {
            document.getElementById('location-display').innerHTML = 
                `<p class="text-danger"><i class="fas fa-exclamation-triangle me-2"></i>Location unavailable: ${error.message}</p>`;
        },
        options
    );
}

function displayEnhancedLocation() {
    if (!userLocation) return;

    const accuracyClass = getAccuracyClass(userLocation.accuracy);
    const accuracyText = getAccuracyText(userLocation.accuracy);
    
    const locationHtml = `
        <div class="location-details ${isEmergencyMode ? 'emergency' : 'high-accuracy'}">
            <p><strong><i class="fas fa-crosshairs me-2"></i>Current Location:</strong></p>
            <p><small>Latitude: ${userLocation.latitude.toFixed(6)}</small></p>
            <p><small>Longitude: ${userLocation.longitude.toFixed(6)}</small></p>
            <p><small class="${accuracyClass}">Accuracy: ±${Math.round(userLocation.accuracy)}m (${accuracyText})</small></p>
            ${userLocation.speed ? `<p><small>Speed: ${Math.round(userLocation.speed * 3.6)} km/h</small></p>` : ''}
            <p><small>Last Updated: ${new Date(userLocation.timestamp).toLocaleTimeString()}</small></p>
            <div class="mt-2">
                <button class="btn btn-sm btn-outline-primary me-2" onclick="shareLocation()">
                    <i class="fas fa-share me-1"></i>Share
                </button>
                <button class="btn btn-sm btn-outline-success" onclick="getDirections('nearest police')">
                    <i class="fas fa-directions me-1"></i>Directions
                </button>
            </div>
        </div>
    `;
    
    document.getElementById('location-display').innerHTML = locationHtml;
}

function getAccuracyClass(accuracy) {
    if (accuracy <= 5) return 'accuracy-excellent';
    if (accuracy <= 20) return 'accuracy-good';
    return 'accuracy-poor';
}

function getAccuracyText(accuracy) {
    if (accuracy <= 5) return 'Excellent';
    if (accuracy <= 20) return 'Good';
    return 'Poor';
}

// Enhanced Tracking Functions
function toggleTracking() {
    if (isTracking) {
        stopTracking();
    } else {
        startTracking();
    }
}

function startTracking() {
    if (isTracking) return;

    const options = {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
    };

    locationWatchId = navigator.geolocation.watchPosition(
        position => {
            userLocation = {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                accuracy: position.coords.accuracy,
                timestamp: new Date().toISOString(),
                speed: position.coords.speed,
                heading: position.coords.heading
            };
            
            displayEnhancedLocation();
            findNearbyStations(); // Recalculate nearby stations on location update
            updateGlobeLocation(userLocation.latitude, userLocation.longitude);
            
            if (isEmergencyMode) {
                transmitLocationToPolice();
            }
            
            // Store location history
            storeLocationHistory(userLocation);
        },
        error => {
            console.error('Location tracking error:', error);
            showNotification('Location tracking error: ' + error.message, 'error');
        },
        options
    );

    isTracking = true;
    updateStatus('location', 'active', 'Tracking');
    document.getElementById('tracking-btn-text').textContent = 'Stop Tracking';
    
    showNotification('High-precision location tracking started', 'success');
}

function stopTracking() {
    if (locationWatchId) {
        navigator.geolocation.clearWatch(locationWatchId);
        locationWatchId = null;
    }

    isTracking = false;
    updateStatus('location', 'warning', 'Stopped');
    document.getElementById('tracking-btn-text').textContent = 'Start Tracking';
    
    showNotification('Location tracking stopped', 'info');
}

// Emergency Response System
function triggerEmergency() {
    confirmEmergencyAction();
}

function triggerImmediateEmergency() {
    executeEmergencyProtocol();
}

function confirmEmergencyAction() {
    const confirmed = confirm('⚠ EMERGENCY ALERT ⚠\n\nThis will:\n• Call police (8777576366)\n• Start location tracking\n• Begin photo capture\n• Alert emergency contacts\n\nProceed?');
    
    if (confirmed) {
        executeEmergencyProtocol();
    }
}

function executeEmergencyProtocol() {
    isEmergencyMode = true;
    emergencyStartTime = new Date();
    
    // Update UI for emergency mode
    document.getElementById('emergency-banner').classList.remove('d-none');
    document.querySelector('.emergency-btn').classList.add('active');
    updateStatus('emergency', 'danger', 'ACTIVE');
    
    // Start all emergency protocols
    showEmergencyProgress();
    startTracking();
    activateStrangerDetection();
    callPolice();
    notifyEmergencyContacts();
    startEmergencyPhotoCapture();
    
    // Send immediate alert to police with all data
    transmitEmergencyDataToPolice();
    
    showNotification('🚨 EMERGENCY MODE ACTIVATED 🚨', 'error');
}

function callPolice() {
    const phoneNumber = CONFIG.emergencyNumber;
    
    if (confirm(`Call Police (${phoneNumber}) now?`)) {
        // For web app, open the phone dialer
        window.open(`tel:${phoneNumber}`, '_self');
        
        // Log the call attempt
        logEmergencyAction('police_call_initiated', {
            number: phoneNumber,
            timestamp: new Date().toISOString(),
            location: userLocation
        });
    }
}

// Advanced Camera and Photo Capture
async function activateStrangerDetection() {
    if (strangerDetectionActive) {
        stopStrangerDetection();
        return;
    }

    try {
        // Request camera access
        cameraStream = await navigator.mediaDevices.getUserMedia({
            video: { 
                facingMode: 'user',
                width: { ideal: 1280 },
                height: { ideal: 720 }
            },
            audio: false
        });

        const video = document.getElementById('hidden-camera');
        video.srcObject = cameraStream;
        
        strangerDetectionActive = true;
        updateStatus('camera', 'active', 'Monitoring');
        document.getElementById('stranger-btn-text').textContent = 'Stop Detection';
        
        // Start automatic photo capture
        if (isEmergencyMode) {
            startEmergencyPhotoCapture();
        }
        
        showNotification('Stranger detection activated', 'warning');
        
    } catch (error) {
        console.error('Camera access error:', error);
        showNotification('Camera access denied or unavailable', 'error');
        updateStatus('camera', 'danger', 'Error');
    }
}

function stopStrangerDetection() {
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
    }
    
    strangerDetectionActive = false;
    updateStatus('camera', 'warning', 'Disabled');
    document.getElementById('stranger-btn-text').textContent = 'Activate Stranger Detection';
    
    showNotification('Stranger detection stopped', 'info');
}

function startEmergencyPhotoCapture() {
    if (!strangerDetectionActive || !cameraStream) {
        activateStrangerDetection().then(() => {
            if (strangerDetectionActive) {
                startEmergencyPhotoCapture();
            }
        });
        return;
    }

    // Capture photo immediately
    capturePhoto('emergency_start');
    
    // Set up interval for regular captures during emergency
    const photoInterval = setInterval(() => {
        if (isEmergencyMode && strangerDetectionActive) {
            capturePhoto('emergency_monitoring');
        } else {
            clearInterval(photoInterval);
        }
    }, CONFIG.photoInterval);
}

function capturePhoto(reason = 'manual') {
    if (!cameraStream) {
        showNotification('Camera not available for photo capture', 'error');
        return;
    }

    const video = document.getElementById('hidden-camera');
    const canvas = document.getElementById('photo-canvas');
    const context = canvas.getContext('2d');

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    // Draw video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Convert to base64 image
    const imageDataUrl = canvas.toDataURL('image/jpeg', 0.8);
    
    // Create photo record
    const photoRecord = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        reason: reason,
        location: userLocation ? { ...userLocation } : null,
        dataUrl: imageDataUrl,
        uploaded: false
    };

    // Store photo
    capturedPhotos.push(photoRecord);
    
    // Limit stored photos
    if (capturedPhotos.length > CONFIG.maxPhotos) {
        capturedPhotos.shift();
    }

    // Update UI
    displayPhotoEvidence();
    
    // Upload to server if in emergency mode
    if (isEmergencyMode) {
        uploadPhotoToServer(photoRecord);
    }

    console.log(`Photo captured: ${reason} at ${photoRecord.timestamp}`);
}

function displayPhotoEvidence() {
    const gallery = document.getElementById('photo-gallery');
    const evidenceSection = document.getElementById('photo-evidence');
    
    if (capturedPhotos.length === 0) {
        evidenceSection.classList.add('d-none');
        return;
    }

    evidenceSection.classList.remove('d-none');
    
    const recentPhotos = capturedPhotos.slice(-6); // Show last 6 photos
    
    const photosHtml = recentPhotos.map(photo => `
        <div class="col-4">
            <div class="photo-evidence-item">
                <img src="${photo.dataUrl}" alt="Evidence photo" onclick="viewPhotoFullSize('${photo.id}')">
                <div class="photo-timestamp">
                    ${new Date(photo.timestamp).toLocaleTimeString()}
                    ${photo.uploaded ? '<i class="fas fa-cloud-upload-alt ms-1"></i>' : '<i class="fas fa-clock ms-1"></i>'}
                </div>
            </div>
        </div>
    `).join('');
    
    gallery.innerHTML = photosHtml;
}

function viewPhotoFullSize(photoId) {
    const photo = capturedPhotos.find(p => p.id == photoId);
    if (!photo) return;

    // Create modal to view full-size photo
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.innerHTML = `
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Evidence Photo</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body text-center">
                    <img src="${photo.dataUrl}" class="img-fluid" alt="Evidence photo">
                    <div class="mt-3">
                        <p><strong>Captured:</strong> ${new Date(photo.timestamp).toLocaleString()}</p>
                        <p><strong>Reason:</strong> ${photo.reason}</p>
                        ${photo.location ? `<p><strong>Location:</strong> ${photo.location.latitude.toFixed(6)}, ${photo.location.longitude.toFixed(6)}</p>` : ''}
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" class="btn btn-primary" onclick="downloadPhoto('${photoId}')">Download</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    const modalInstance = new bootstrap.Modal(modal);
    modalInstance.show();
    
    modal.addEventListener('hidden.bs.modal', () => {
        document.body.removeChild(modal);
    });
}

// Enhanced Police Station Services
function loadNearbyStations() {
    // Enhanced mock data with real coordinates for better accuracy
    nearbyStations = [
        {
            id: 1,
            name: 'Central Police Station',
            address: '123 Main Street, Downtown',
            phone: CONFIG.emergencyNumber,
            distance: '0.8 km',
            coordinates: { lat: 28.6139, lng: 77.2090 },
            emergency: true,
            specialization: 'Women Safety Cell'
        },
        {
            id: 2,
            name: 'North District Police Station',
            address: '456 North Avenue',
            phone: CONFIG.emergencyNumber,
            distance: '1.2 km',
            coordinates: { lat: 28.6169, lng: 77.2080 },
            emergency: true,
            specialization: 'General'
        },
        {
            id: 3,
            name: 'Women Police Station',
            address: '789 Safety Road',
            phone: CONFIG.emergencyNumber,
            distance: '1.5 km',
            coordinates: { lat: 28.6119, lng: 77.2100 },
            emergency: true,
            specialization: 'Women & Child Protection'
        }
    ];
    
    displayNearbyStations();
}

function findNearbyStations() {
    if (!userLocation) return;

    const sortedStations = nearbyStations.map(station => {
        const distance = getDistance(
            userLocation.latitude,
            userLocation.longitude,
            station.coordinates.lat,
            station.coordinates.lng
        );
        return { ...station, distance };
    }).sort((a, b) => a.distance - b.distance);

    // Update the main nearbyStations array with sorted and distanced data
    nearbyStations = sortedStations;

    displayNearbyStations();
    updateGlobeMarkers();
}

function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of the Earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km
}

function deg2rad(deg) {
    return deg * (Math.PI / 180);
}

function displayNearbyStations() {
    const stationsHtml = nearbyStations.map((station, index) => `
        <div class="station-item ${index === 0 ? 'nearest' : ''}">
            <div class="d-flex justify-content-between align-items-start">
                <div class="flex-grow-1">
                    <h6 class="mb-1">${station.name} ${index === 0 ? '<span class="badge bg-success ms-1">Nearest</span>' : ''}</h6>
                    <p class="mb-1 text-muted small">${station.address}</p>
                    <p class="mb-1"><small><strong>Specialization:</strong> ${station.specialization}</small></p>
                    <span class="badge bg-primary">${station.distance}</span>
                </div>
                <div class="btn-group-vertical btn-group-sm">
                    <button class="btn btn-outline-danger" onclick="callStation('${station.phone}')" title="Call">
                        <i class="fas fa-phone"></i>
                    </button>
                    <button class="btn btn-outline-info" onclick="getDirections('${station.name}')" title="Directions">
                        <i class="fas fa-directions"></i>
                    </button>
                    <button class="btn btn-outline-warning" onclick="alertStation('${station.id}')" title="Alert">
                        <i class="fas fa-bell"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    document.getElementById('stations-list').innerHTML = stationsHtml;
}

function alertStation(stationId) {
    const station = nearbyStations.find(s => s.id == stationId);
    if (!station) return;

    if (confirm(`Send emergency alert to ${station.name}?`)) {
        // Simulate sending alert to police station
        const alertData = {
            stationId: stationId,
            userLocation: userLocation,
            emergencyType: 'women_safety',
            timestamp: new Date().toISOString(),
            userInfo: currentUser,
            photos: capturedPhotos.filter(p => p.reason.includes('emergency'))
        };

        // In real implementation, this would be sent to police system
        console.log('Emergency alert sent to police:', alertData);
        
        showNotification(`Emergency alert sent to ${station.name}`, 'success');
        
        // Log the alert
        logEmergencyAction('police_alert_sent', alertData);
    }
}

// Enhanced Emergency Data Transmission
function transmitEmergencyDataToPolice() {
    const emergencyData = {
        type: 'emergency_alert',
        timestamp: emergencyStartTime.toISOString(),
        user: {
            id: currentUser?.id,
            name: currentUser?.name,
            email: currentUser?.email
        },
        location: userLocation,
        evidence: {
            photos: capturedPhotos.filter(p => p.reason.includes('emergency')),
            locationHistory: getLocationHistory()
        },
        contacts: emergencyContacts,
        deviceInfo: getDeviceInfo()
    };

    // In real implementation, this would be sent to police dispatch system
    console.log('Emergency data transmitted to police:', emergencyData);
    
    // Simulate successful transmission
    setTimeout(() => {
        showNotification('Emergency data transmitted to police dispatch', 'success');
    }, 2000);
    
    return emergencyData;
}

function transmitLocationToPolice() {
    if (!userLocation || !isEmergencyMode) return;

    const locationUpdate = {
        type: 'location_update',
        timestamp: new Date().toISOString(),
        userId: currentUser?.id,
        location: userLocation,
        accuracy: userLocation.accuracy,
        emergencyId: emergencyStartTime?.getTime()
    };

    // In real implementation, send to police tracking system
    console.log('Location update sent to police:', locationUpdate);
}

// Enhanced AI Chat System
function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();
    
    if (!message) return;

    addMessageToChat(message, 'user');
    chatInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    setTimeout(() => {
        removeTypingIndicator();
        const response = generateEnhancedAIResponse(message);
        addMessageToChat(response, 'bot');
    }, 1000);
}

function generateEnhancedAIResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Emergency detection with immediate response
    if (/emergency|help|danger|urgent|threat|stalker|following|scared/.test(message)) {
        if (!isEmergencyMode) {
            setTimeout(() => {
                if (confirm('🚨 EMERGENCY DETECTED 🚨\n\nThe AI detected potential emergency keywords in your message.\n\nActivate emergency protocols now?')) {
                    executeEmergencyProtocol();
                }
            }, 1000);
        }
        
        return `🚨 EMERGENCY DETECTED 🚨

I've detected you may be in danger. Here's immediate help:

IMMEDIATE ACTIONS:
1. 📞 Call Police: ${CONFIG.emergencyNumber}
2. 📍 Share your location now
3. 📷 I can start photo evidence capture
4. 🏃 Move to nearest safe location

QUICK COMMANDS:
• Say "ACTIVATE EMERGENCY" to start all protocols
• Say "CALL POLICE" for direct call
• Say "SILENT HELP" for discrete assistance

Current Status:
• Location: ${userLocation ? 'Available' : 'Getting location...'}
• Camera: ${strangerDetectionActive ? 'Active' : 'Ready to activate'}
• Emergency Mode: ${isEmergencyMode ? 'ACTIVE' : 'Ready'}

I'm here to help you stay safe. What do you need right now?`;
    }

    // Activation commands
    if (/activate emergency|start emergency|emergency mode/.test(message)) {
        setTimeout(() => executeEmergencyProtocol(), 500);
        return "🚨 ACTIVATING EMERGENCY MODE 🚨\n\nStarting all safety protocols now...";
    }

    if (/call police|contact police/.test(message)) {
        setTimeout(() => callPolice(), 500);
        return `📞 **CALLING POLICE** 📞\n\nInitiating call to ${CONFIG.emergencyNumber}...`;
    }

    if (/start tracking|track location/.test(message)) {
        setTimeout(() => startTracking(), 500);
        return "📍 STARTING LOCATION TRACKING 📍\n\nHigh-precision GPS tracking activated...";
    }

    if (/take photo|capture photo|stranger detection/.test(message)) {
        setTimeout(() => activateStrangerDetection(), 500);
        return "📷 ACTIVATING CAMERA 📷\n\nStarting stranger detection and photo evidence capture...";
    }

    // Safety guidance responses
    if (/self defense|protect|fighting|attack/.test(message)) {
        return `🥋 SELF-DEFENSE GUIDANCE 🥋

IMMEDIATE TACTICS:
• Target vulnerable points: Eyes, nose, throat, groin, knees
• Use your voice: Scream "FIRE!" or "CALL POLICE!"
• Create distance: Strike and run to safety
• Use surroundings: Keys, umbrella, any objects as weapons

BODY POSITIONING:
• Keep hands up and ready
• Stand at an angle (smaller target)
• Watch their hands and feet
• Stay balanced and mobile

ESCAPE STRATEGIES:
• Look for exits constantly
• Move toward people/lights
• Trust your instincts
• Better to run than fight

Remember: Your goal is to escape, not to fight. Would you like specific techniques for different scenarios?`;
    }

    if (/legal|rights|police|report/.test(message)) {
        return `⚖ LEGAL RIGHTS & PROCEDURES ⚖

YOUR RIGHTS:
• FIR Filing: Can file at ANY police station
• Zero FIR: Emergency filing from anywhere
• Free Legal Aid: Available for all women
• Medical Examination: Right to female doctor
• Privacy Protection: Identity protection in cases

REPORTING PROCESS:
1. Call Police: ${CONFIG.emergencyNumber} (immediate)
2. File Complaint: Within 24 hours preferred
3. Medical Check: If physical harm occurred
4. Evidence Collection: Photos, messages, witnesses
5. Legal Support: Seek women's rights organizations

IMPORTANT NUMBERS:
• Police: ${CONFIG.emergencyNumber}
• Women Helpline: 1091
• Legal Aid: 15100
• NCW: 011-26942369

Evidence Tips:
• Screenshot threatening messages
• Save audio/video recordings
• Keep witness contact details
• Document all incidents with date/time

Need help with a specific legal situation?`;
    }

    if (/workplace|office|harassment|colleague/.test(message)) {
        return `🏢 WORKPLACE SAFETY 🏢

HARASSMENT RESPONSE:
1. Document Everything: Date, time, witnesses, exact words
2. Internal Complaint: Report to HR/Internal Committee
3. Written Complaint: Always submit in writing
4. Keep Copies: Of all communications and responses
5. Seek Support: Trusted colleagues, union representatives

PREVENTION STRATEGIES:
• Avoid isolated areas (elevators, parking, late hours)
• Keep communication professional and documented
• Trust your instincts about uncomfortable situations
• Build supportive relationships with colleagues

LEGAL PROTECTIONS:
• POSH Act 2013 protects against workplace harassment
• Internal Complaints Committee (ICC) mandatory
• External committee if company has <10 employees
• Compensation and corrective actions available

RED FLAGS:
• Inappropriate comments about appearance
• Unwanted physical contact
• Sexual jokes or innuendos
• Promises/threats related to job/promotions

Would you like guidance on filing a specific complaint?`;
    }

    if (/travel|alone|trip|transport/.test(message)) {
        return `🚗 SOLO TRAVEL SAFETY 🚗

BEFORE TRAVELING:
• Share detailed itinerary with trusted contacts
• Research area safety and emergency numbers
• Pack safety items (whistle, flashlight, power bank)
• Download offline maps and safety apps

TRANSPORTATION SAFETY:
• Taxis/Rides: Share ride details, sit behind driver
• Public Transport: Stay near other women, avoid empty compartments
• Walking: Stick to well-lit, populated areas
• Night Travel: Extra caution, prefer trusted drivers

ACCOMMODATION:
• Choose well-reviewed places in safe areas
• Check room security (locks, phone access)
• Inform reception of your local contact
• Keep emergency numbers accessible

DURING TRAVEL:
• Regular check-ins with family/friends
• Trust local women for advice
• Keep phone charged and carry power bank
• Stay alert and avoid excessive alcohol

EMERGENCY PREPAREDNESS:
• Know local emergency numbers
• Keep some cash for emergencies
• Have backup communication methods
• Know nearest hospital/police station locations

Planning a specific trip? I can provide location-specific advice!`;
    }

    // Status and information requests
    if (/status|what's active|current state/.test(message)) {
        return `📊 CURRENT SAFETY STATUS 📊

System Status:
• Emergency Mode: ${isEmergencyMode ? '🔴 ACTIVE' : '🟢 Standby'}
• Location Tracking: ${isTracking ? '🟢 Active' : '🟡 Ready'}
• Camera Monitoring: ${strangerDetectionActive ? '🟢 Active' : '🟡 Ready'}
• Location Accuracy: ${userLocation ? getAccuracyText(userLocation.accuracy) : 'Not available'}

Emergency Contacts: ${emergencyContacts.length} configured
Evidence Photos: ${capturedPhotos.length} captured
Nearby Police Stations: ${nearbyStations.length} identified

Quick Actions Available:
• "ACTIVATE EMERGENCY" - Full emergency mode
• "START TRACKING" - Begin location monitoring
• "TAKE PHOTO" - Capture evidence
• "CALL POLICE" - Emergency call

How can I help enhance your safety?`;
    }

    // Default helpful response
    return `🛡 SAFETY ASSISTANT READY 🛡

I'm your AI safety companion, equipped with advanced threat detection. I can help with:

🚨 EMERGENCY ASSISTANCE:
• Instant emergency protocol activation
• Police calling and location sharing
• Evidence capture and storage

📍 LOCATION SERVICES:
• High-precision GPS tracking
• Nearby police station finding
• Real-time location sharing

📷 EVIDENCE COLLECTION:
• Automatic photo capture
• Stranger detection monitoring
• Cloud evidence storage

💡 SAFETY GUIDANCE:
• Self-defense techniques
• Legal rights information
• Travel safety tips
• Workplace harassment help

🤖 SMART DETECTION:
I continuously monitor our conversation for emergency keywords and can automatically suggest help.

QUICK COMMANDS:
• "EMERGENCY" - Activate all protocols
• "CALL POLICE" - Direct emergency call
• "TRACK ME" - Start location monitoring
• "TAKE PHOTO" - Evidence capture

What safety assistance do you need today?`;
}

function showTypingIndicator() {
    const typingHtml = `
        <div class="message bot-message typing-indicator">
            <div class="message-content">
                <div class="typing-dots">
                    <span></span><span></span><span></span>
                </div>
            </div>
        </div>
    `;
    document.getElementById('chatMessages').insertAdjacentHTML('beforeend', typingHtml);
    document.getElementById('chatMessages').scrollTop = document.getElementById('chatMessages').scrollHeight;
}

function removeTypingIndicator() {
    const typingIndicator = document.querySelector('.typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Utility Functions
function updateStatus(type, status, text) {
    const statusDot = document.getElementById(`${type}-status`);
    const statusText = document.getElementById(`${type}-status-text`);
    
    if (statusDot && statusText) {
        statusDot.className = `status-dot ${status}`;
        statusText.textContent = text;
    }
}

function showNotification(message, type = 'info') {
    const alertClass = `alert-${type === 'error' ? 'danger' : type}`;
    const icon = {
        success: 'check-circle',
        error: 'exclamation-triangle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    }[type];
    
    const notificationHtml = `
        <div class="alert ${alertClass} alert-dismissible fade show position-fixed" 
             style="top: 20px; right: 20px; z-index: 9999; min-width: 300px; max-width: 400px;" role="alert">
            <i class="fas fa-${icon} me-2"></i>${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', notificationHtml);
    
    setTimeout(() => {
        const notifications = document.querySelectorAll('.alert.position-fixed');
        notifications.forEach(notification => {
            if (notification.textContent.includes(message)) {
                notification.remove();
            }
        });
    }, 5000);
}

function showEmergencyProgress() {
    const progressHtml = `
        <div class="alert alert-danger" role="alert">
            <h5><i class="fas fa-exclamation-triangle me-2"></i>🚨 EMERGENCY PROTOCOLS ACTIVATED 🚨</h5>
            <div class="progress mt-2">
                <div class="progress-bar progress-bar-striped progress-bar-animated bg-danger" 
                     role="progressbar" style="width: 100%"></div>
            </div>
            <ul class="mt-2 mb-0">
                <li>✅ Police notification initiated</li>
                <li>✅ Location tracking started</li>
                <li>✅ Camera monitoring activated</li>
                <li>✅ Emergency contacts alerted</li>
                <li>✅ Evidence collection started</li>
            </ul>
        </div>
    `;
    
    document.body.insertAdjacentHTML('afterbegin', 
        `<div id="emergency-progress" class="position-fixed w-100" style="top: 0; z-index: 9999; padding: 1rem;">${progressHtml}</div>`
    );
    
    setTimeout(() => {
        const progress = document.getElementById('emergency-progress');
        if (progress) progress.remove();
    }, 10000);
}

function storeLocationHistory(location) {
    const history = JSON.parse(localStorage.getItem('locationHistory') || '[]');
    history.push(location);
    
    // Keep only last 100 locations
    if (history.length > 100) {
        history.shift();
    }
    
    localStorage.setItem('locationHistory', JSON.stringify(history));
}

function getLocationHistory() {
    return JSON.parse(localStorage.getItem('locationHistory') || '[]');
}

function logEmergencyAction(action, data) {
    const log = JSON.parse(localStorage.getItem('emergencyLog') || '[]');
    log.push({
        action: action,
        timestamp: new Date().toISOString(),
        data: data
    });
    
    localStorage.setItem('emergencyLog', JSON.stringify(log));
    console.log(`Emergency action logged: ${action}`, data);
}

function getDeviceInfo() {
    return {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        cookieEnabled: navigator.cookieEnabled,
        onLine: navigator.onLine,
        screenWidth: screen.width,
        screenHeight: screen.height
    };
}

// Additional utility functions for the enhanced features
function uploadPhotoToServer(photoRecord) {
    // Simulate upload to server
    setTimeout(() => {
        photoRecord.uploaded = true;
        console.log('Photo uploaded to server:', photoRecord.id);
        displayPhotoEvidence(); // Refresh display
    }, 2000);
}

function downloadPhoto(photoId) {
    const photo = capturedPhotos.find(p => p.id == photoId);
    if (!photo) return;

    const link = document.createElement('a');
    link.download = `evidence_${photo.timestamp.replace(/[:.]/g, '-')}.jpg`;
    link.href = photo.dataUrl;
    link.click();
}

function maintainEmergencyMode() {
    if (!isEmergencyMode) return;
    
    // Continue location tracking
    if (!isTracking) {
        startTracking();
    }
    
    // Continue photo capture
    if (!strangerDetectionActive) {
        activateStrangerDetection();
    }
    
    console.log('Emergency mode maintained in background');
}

function sendSilentAlert() {
    // Send alert without obvious UI changes
    const alertData = {
        type: 'silent_emergency',
        timestamp: new Date().toISOString(),
        location: userLocation,
        user: currentUser
    };
    
    // Log and transmit silently
    logEmergencyAction('silent_alert', alertData);
    
    // Start tracking and photo capture discretely
    if (!isTracking) startTracking();
    if (!strangerDetectionActive) activateStrangerDetection();
    
    // Show minimal notification
    showNotification('Silent alert sent', 'info');
}

// Enhanced Admin Functions (same as before, but with emergency alert management)
function showAdminSection(section) {
    document.querySelectorAll('.list-group-item').forEach(item => {
        item.classList.remove('active');
    });
    event.target.classList.add('active');
    
    const content = document.getElementById('admin-content');
    
    switch(section) {
        case 'emergency-alerts':
            content.innerHTML = getEmergencyAlertsHTML();
            break;
        case 'live-tracking':
            content.innerHTML = getLiveTrackingHTML();
            break;
        case 'evidence':
            content.innerHTML = getEvidenceManagementHTML();
            break;
        case 'users':
            content.innerHTML = getUserManagementHTML();
            break;
        case 'reports':
            content.innerHTML = getReportsHTML();
            break;
    }
}

function getEmergencyAlertsHTML() {
    return `
        <div class="admin-section">
            <h3>🚨 Emergency Alerts Dashboard</h3>
            <div class="row mb-4">
                <div class="col-md-3">
                    <div class="stats-card danger">
                        <span class="stats-number">3</span>
                        <small>Active Emergencies</small>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="stats-card warning">
                        <span class="stats-number">7</span>
                        <small>Pending Response</small>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="stats-card success">
                        <span class="stats-number">45</span>
                        <small>Resolved Today</small>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="stats-card">
                        <span class="stats-number">2.3min</span>
                        <small>Avg Response Time</small>
                    </div>
                </div>
            </div>
            
            <div class="table-responsive">
                <table class="table table-striped">
                    <thead>
                        <tr>
                            <th>Time</th>
                            <th>User</th>
                            <th>Location</th>
                            <th>Type</th>
                            <th>Evidence</th>
                            <th>Priority</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="alert-priority-high">
                            <td>11:45 AM</td>
                            <td>Sarah J. (ID: 1234)</td>
                            <td>Downtown Area<br><small>28.6139, 77.2090</small></td>
                            <td>Stranger Following</td>
                            <td>📷 3 Photos<br>📍 Live GPS</td>
                            <td><span class="badge bg-danger">HIGH</span></td>
                            <td>
                                <button class="btn btn-sm btn-danger">Respond</button>
                                <button class="btn btn-sm btn-info">Track</button>
                                <button class="btn btn-sm btn-warning">Call</button>
                            </td>
                        </tr>
                        <tr class="alert-priority-medium">
                            <td>11:30 AM</td>
                            <td>Emily D. (ID: 1235)</td>
                            <td>North District<br><small>28.6169, 77.2080</small></td>
                            <td>Harassment Report</td>
                            <td>📷 1 Photo<br>📍 GPS</td>
                            <td><span class="badge bg-warning">MEDIUM</span></td>
                            <td>
                                <button class="btn btn-sm btn-primary">Review</button>
                                <button class="btn btn-sm btn-success">Assign</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// Dummy functions to avoid errors if they are called from HTML
function updateUIForLoggedInUser() {
    const loginDropdown = document.getElementById('loginDropdown');
    if (currentUser) {
        loginDropdown.innerHTML = `<i class="fas fa-user-check me-1"></i>${currentUser.name}`;
        if (currentUser.type === 'admin') {
            document.getElementById('admin-dashboard').classList.remove('d-none');
        }
    } else {
        loginDropdown.innerHTML = `<i class="fas fa-user me-1"></i>Login`;
        document.getElementById('admin-dashboard').classList.add('d-none');
    }
}

function loadEmergencyContacts() {}
function checkDeviceCapabilities() {}

function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();
    if (!message) return;

    addMessageToChat(message, 'user');
    chatInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    setTimeout(() => {
        removeTypingIndicator();
        const response = generateEnhancedAIResponse(message);
        addMessageToChat(response, 'bot');
    }, 1000);
}

function addMessageToChat(message, sender) {
    const chatMessages = document.getElementById('chatMessages');
    const messageElement = document.createElement('div');
    messageElement.className = `message ${sender}-message`;
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    messageContent.innerText = message;
    
    messageElement.appendChild(messageContent);
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}


function shareLocation() {}
function getDirections() {}
function callStation() {}
function notifyEmergencyContacts() {}
function getLiveTrackingHTML() {}
function getEvidenceManagementHTML() {}
function getUserManagementHTML() {}
function getReportsHTML() {}

function showLogin(type) {
    const modal = new bootstrap.Modal(document.getElementById('loginModal'));
    const title = document.getElementById('loginModalTitle');
    title.textContent = `${type.charAt(0).toUpperCase() + type.slice(1)} Login`;
    document.getElementById('loginForm').dataset.type = type;
    modal.show();
}

function handleLogin() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const type = document.getElementById('loginForm').dataset.type;

    // Simulated login
    if (email && password) {
        currentUser = {
            name: email.split('@')[0],
            email: email,
            type: type
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateUIForLoggedInUser();
        const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
        modal.hide();
        showNotification(`Logged in as ${currentUser.name}`, 'success');
    } else {
        showNotification('Please enter email and password', 'error');
    }
}


// Initialize everything when page loads
window.addEventListener('load', function() {
    console.log('SafeGuard Plus - Advanced Women Safety Platform initialized');
});

// 3D Globe Functions
function initialize3DGlobe() {
    const globeContainer = document.getElementById('globe-container');
    if (!globeContainer) return;

    // Scene, camera, and renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, globeContainer.clientWidth / globeContainer.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(globeContainer.clientWidth, globeContainer.clientHeight);
    globeContainer.appendChild(renderer.domElement);

    // Globe geometry
    const geometry = new THREE.SphereGeometry(5, 32, 32);
    const texture = new THREE.TextureLoader().load('https://threejs.org/examples/textures/land_ocean_ice_cloud_2048.jpg');
    const material = new THREE.MeshBasicMaterial({ map: texture });
    const globe = new THREE.Mesh(geometry, material);
    scene.add(globe);

    camera.position.z = 10;

    // Add a group for markers
    const markers = new THREE.Group();
    scene.add(markers);

    // Animation loop
    function animate(time) {
        requestAnimationFrame(animate);
        TWEEN.update(time);
        globe.rotation.y += 0.0005; // Slower rotation
        renderer.render(scene, camera);
    }

    animate();

    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = globeContainer.clientWidth / globeContainer.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(globeContainer.clientWidth, globeContainer.clientHeight);
    });

    window.updateGlobeLocation = (lat, lon) => {
        // Remove previous user marker
        const existingUserMarker = scene.getObjectByName("userMarker");
        if (existingUserMarker) {
            markers.remove(existingUserMarker);
        }

        const userMarker = new THREE.Mesh(
            new THREE.SphereGeometry(0.1, 16, 16),
            new THREE.MeshBasicMaterial({ color: 0xff0000 })
        );
        const userPosition = latLonToVector3(lat, lon, 5.1);
        userMarker.position.copy(userPosition);
        userMarker.name = "userMarker";
        markers.add(userMarker);

        // Animate globe to center on the new location
        const targetRotation = new THREE.Euler(
            lat * (Math.PI / 180),
            -lon * (Math.PI / 180),
            0
        );

        new TWEEN.Tween(globe.rotation)
            .to({ x: targetRotation.x, y: targetRotation.y, z: targetRotation.z }, 1000)
            .easing(TWEEN.Easing.Quadratic.Out)
            .start();
    };

    window.updateGlobeMarkers = () => {
        // Clear existing markers
        while (markers.children.length > 0) {
            const child = markers.children[0];
            if (child.name !== "userMarker") {
                markers.remove(child);
            } else {
                // Keep the user marker
                break;
            }
        }

        nearbyStations.forEach(station => {
            const stationMarker = new THREE.Mesh(
                new THREE.SphereGeometry(0.05, 16, 16),
                new THREE.MeshBasicMaterial({ color: 0x0000ff })
            );
            const stationPosition = latLonToVector3(station.coordinates.lat, station.coordinates.lng, 5.05);
            stationMarker.position.copy(stationPosition);
            markers.add(stationMarker);
        });
    };

    function latLonToVector3(lat, lon, radius) {
        const phi = (90 - lat) * (Math.PI / 180);
        const theta = (lon + 180) * (Math.PI / 180);

        const x = -(radius * Math.sin(phi) * Math.cos(theta));
        const z = radius * Math.sin(phi) * Math.sin(theta);
        const y = radius * Math.cos(phi);

        return new THREE.Vector3(x, y, z);
    }
}