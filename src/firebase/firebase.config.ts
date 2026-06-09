// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCxs7A15vK9smQ18sO10bqP7qpZ_JlZxl0",
  authDomain: "fund-rising-app.firebaseapp.com",
  projectId: "fund-rising-app",
  storageBucket: "fund-rising-app.firebasestorage.app",
  messagingSenderId: "442005078338",
  appId: "1:442005078338:web:34a1c79ba8056e616e48db"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();