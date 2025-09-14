import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCL1crs6TFPLZLZR607kBU1UHkYrGaCxmU",
    authDomain: "healthsync-7263e.firebaseapp.com",
    projectId: "healthsync-7263e",
    storageBucket: "healthsync-7263e.appspot.com",
    messagingSenderId: "769113656753",
    appId: "1:769113656753:web:f80edc9673615912d44190"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const loginForm = document.getElementById('loginForm');
const errorMessageDiv = document.getElementById('loginErrorMessage');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorMessageDiv.classList.add('hidden'); // Hide error message on new attempt

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // After successful authentication, check user's role and onboarding status in Firestore
        const userDocRef = doc(db, "users", user.uid);
        const userDoc = await getDoc(userDocRef);

        if (userDoc.exists()) {
            const userData = userDoc.data();
            
            // Check if the user is a patient
            if (userData.role === 'patient') {
                // Check if they have completed the onboarding process
                if (userData.onboardingComplete) {
                    window.location.href = 'patient.html'; // Go to the main dashboard
                } else {
                    window.location.href = 'patient-onboarding.html'; // Go to the onboarding form
                }
            } else {
                // Handle cases for other roles, like 'doctor'
                showError("This login is for patients only.");
                auth.signOut(); // Sign out non-patients
            }
        } else {
            showError("User data not found. Please contact support.");
            auth.signOut();
        }

    } catch (error) {
        // Handle authentication errors
        console.error("Login failed:", error.code);
        if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
            showError("Invalid email or password. Please try again.");
        } else {
            showError("An unexpected error occurred. Please try again later.");
        }
    }
});

// This function runs when the webpage has finished loading.
document.addEventListener('DOMContentLoaded', function() {

    // Find the Google login button by its ID.
    const googleLoginButton = document.getElementById('googleLoginBtn');

    // Check if the button was found on the page.
    if (googleLoginButton) {
        // Add an event listener that waits for the user to click the button.
        googleLoginButton.addEventListener('click', function(event) {
            // Prevent the link from navigating to "#".
            event.preventDefault(); 
            
            // --- Placeholder Action ---
            // This alert shows that the button is now interactive.
            // In a real application, you would replace this alert with the
            // function from Google's library to start the sign-in process.
            alert('Google Sign-In button clicked! Integrating the Google API is the next step.');

            console.log('Google Sign-In initiated.');
            
            // Example of what real code might look like (for illustration only):
            // google.accounts.id.prompt(); 
        });
    }

    // You can also add a handler for the main login form here.
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            alert('Standard Sign-In form submitted!');
            console.log('Login form submitted.');
        });
    }
});

function showError(message) {
    errorMessageDiv.textContent = message;
    errorMessageDiv.classList.remove('hidden');
}
