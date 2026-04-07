import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, RecaptchaVerifier } from 'firebase/auth';

// ---------------------------------------------------------
// TODO: Replace this empty config with your actual Firebase config
// from https://console.firebase.google.com/
// ---------------------------------------------------------
const firebaseConfig = {
  apiKey: "AIzaSyCwNtWqhOxn0dKWbbAQDSTzfvD7sZ4tBtc",
  authDomain: "quickie-delivery-app.firebaseapp.com",
  projectId: "quickie-delivery-app",
  storageBucket: "quickie-delivery-app.firebasestorage.app",
  messagingSenderId: "580927020728",
  appId: "1:580927020728:web:f7daa9da46b2cd672ade4d"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Initialize Recaptcha Verifier
export const setupRecaptcha = (buttonId) => {
  if (!window.recaptchaVerifier) {
    window.recaptchaVerifier = new RecaptchaVerifier(auth, buttonId, {
      'size': 'invisible',
      'callback': (response) => {
        // reCAPTCHA solved, allow signInWithPhoneNumber.
      }
    });
  }
};
