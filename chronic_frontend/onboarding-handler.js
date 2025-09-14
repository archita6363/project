// Import the necessary Firebase services from your configuration file
import { auth, db } from './firebase-config.js';

// Import the specific functions we need from the Firebase SDKs
import { doc, updateDoc } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

// Get the form element from the patient-onboarding.html file
const onboardingForm = document.getElementById('onboardingForm');

// Add a submit event listener to the form
onboardingForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // Prevent the default form submission behavior

    // Check if a user is currently logged in
    const user = auth.currentUser;
    if (user) {
        // Collect the data from the form fields
        const diagnoses = document.getElementById('diagnoses').value.split(',').map(item => item.trim());
        const chronicConditions = document.getElementById('chronicConditions').value.split(',').map(item => item.trim());
        const allergies = document.getElementById('allergies').value.split(',').map(item => item.trim());
        const bloodType = document.getElementById('bloodType').value;
        const ecName = document.getElementById('ecName').value;
        const ecPhone = document.getElementById('ecPhone').value;

        // Create an object with the collected data
        const patientData = {
            diagnoses: diagnoses,
            chronicConditions: chronicConditions,
            allergies: allergies,
            bloodType: bloodType,
            emergencyContact: {
                name: ecName,
                phone: ecPhone
            },
            onboardingComplete: true, // A flag to indicate the onboarding is done
        };

        try {
            // Get a reference to the user's document using their UID
            const userRef = doc(db, "users", user.uid);

            // Use updateDoc to add the new data to the existing user document
            await updateDoc(userRef, patientData);
            
            console.log("Patient profile updated successfully!");
            alert("Your profile has been saved successfully!");
            
            // Redirect the user to their main patient dashboard
            window.location.href = "patient.html";

        } catch (error) {
            console.error("Error updating patient profile:", error);
            alert("An error occurred while saving your profile. Please try again.");
        }
    } else {
        // If no user is logged in, redirect them to the login page
        console.error("No user is logged in. Redirecting to login.");
        window.location.href = "login.html";
    }
});