// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA_-DE0vTXUAoA_2vpwcFWJ8FtgRb4Uwps",
  authDomain: "cardapiodigital-42f0b.firebaseapp.com",
  projectId: "cardapiodigital-42f0b",
  storageBucket: "cardapiodigital-42f0b.firebasestorage.app",
  messagingSenderId: "694106692062",
  appId: "1:694106692062:web:4ac03307d1ad9eb7d4654f",
  measurementId: "G-LNB84FYEEL",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics, firebaseConfig };
