// Import the necessary Firebase SDK functions
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Firebase configuration object (replace with your Firebase project details)
const firebaseConfig = {
  apiKey: "AIzaSyCD988mxEPDM2peiR8Xz4Bqb5ujBOFp2z0",
  authDomain: "onlineexam-bf3ee.firebaseapp.com",
  projectId: "onlineexam-bf3ee",
  storageBucket: "onlineexam-bf3ee.firebasestorage.app",
  messagingSenderId: "485208982183",
  appId: "1:485208982183:web:27c65db6755958c5871182",
  measurementId: "G-82HEB5CHC8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics (optional, can be removed if not used)
const analytics = getAnalytics(app);

// Initialize Firestore
const db = getFirestore(app);

// Export the Firestore instance for use in other files
export default db;
