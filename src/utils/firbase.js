// Import the functions you need from the SDKs you need
import { getAuth, GoogleAuthProvider } from "@firebase/auth";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCA2uUlt_HplBwzVmio-XAcCMUhb0dFa5M",
  authDomain: "netflixgpt-fd9cb.firebaseapp.com",
  projectId: "netflixgpt-fd9cb",
  storageBucket: "netflixgpt-fd9cb.firebasestorage.app",
  messagingSenderId: "300131858862",
  appId: "1:300131858862:web:3849f6047503c10f1f703f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();