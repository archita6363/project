import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Your Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCL1crs6TFPLZLZR607kBU1UHkYrGaCxmU",
    authDomain: "healthsync-7263e.firebaseapp.com",
    projectId: "healthsync-7263e",
    storageBucket: "healthsync-7263e.appspot.com",
    messagingSenderId: "769113656753",
    appId: "1:769113656753:web:f80edc9673615912d44190"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// --- Element Selectors ---
const doctorNameSidebar = document.getElementById('doctorNameSidebar');
const logoutBtn = document.getElementById('logoutBtn');

// Profile Page Selectors
const profileName = document.getElementById('profileName');
const profileEmail = document.getElementById('profileEmail');
const profilePhone = document.getElementById('profilePhone');
const profileCountry = document.getElementById('profileCountry');
const profileHospital = document.getElementById('profileHospital');
const profileSpecialization = document.getElementById('profileSpecialization');

// --- Functions ---

/**
 * Populates the dashboard UI with doctor's data.
 * @param {object} userData - Data from the 'users' collection.
 * @param {object} doctorData - Data from the 'doctorData' collection.
 */
function populateDashboard(userData, doctorData) {
    // Update sidebar
    doctorNameSidebar.textContent = `Dr. ${userData.name}`;

    // Update profile page
    if (profileName) profileName.textContent = `Dr. ${userData.name}`;
    if (profileEmail) profileEmail.textContent = userData.email;
    if (profilePhone) profilePhone.textContent = userData.phone;
    if (profileCountry) profileCountry.textContent = userData.country;
    if (profileHospital) profileHospital.textContent = doctorData.hospital;
    if (profileSpecialization) profileSpecialization.textContent = doctorData.specialization;
}

/**
 * Handles the user sign-out process.
 */
function handleSignOut() {
    signOut(auth).then(() => {
        console.log("User signed out successfully.");
        window.location.href = "web.html";
    }).catch((error) => {
        console.error("Sign out error:", error);
    });
}

// --- Auth State Observer ---
onAuthStateChanged(auth, async (user) => {
    if (user) {
        // User is signed in.
        try {
            const userDocRef = doc(db, "users", user.uid);
            const doctorDataRef = doc(db, "doctorData", user.uid);
            
            const [userDoc, doctorDoc] = await Promise.all([
                getDoc(userDocRef),
                getDoc(doctorDataRef)
            ]);

            if (userDoc.exists() && doctorDoc.exists()) {
                const userData = userDoc.data();
                
                // Verify the user is a doctor
                if (userData.role === 'doctor') {
                    const doctorData = doctorDoc.data();
                    populateDashboard(userData, doctorData);
                } else {
                    // Not a doctor, redirect to login
                    console.log("Access denied. User is not a doctor.");
                    window.location.href = "login.html";
                }
            } else {
                // Data is missing, redirect to login
                console.log("Doctor data not found in Firestore.");
                window.location.href = "login.html";
            }
        } catch (error) {
            console.error("Error fetching doctor data:", error);
            window.location.href = "login.html";
        }
    } else {
        // User is signed out, redirect to login.
        console.log("No user signed in.");
        window.location.href = "login.html";
    }
});

// --- Event Listeners ---
logoutBtn.addEventListener('click', handleSignOut);