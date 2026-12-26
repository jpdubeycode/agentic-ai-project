// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "automate-ai-fdf61.firebaseapp.com",
  projectId: "automate-ai-fdf61",
  storageBucket: "automate-ai-fdf61.firebasestorage.app",
  messagingSenderId: "719127557378",
  appId: "1:719127557378:web:1bae593a3e0d19ddafbe1b",
  measurementId: "G-SYDFVL19DB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();

