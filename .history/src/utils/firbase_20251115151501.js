// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCkmtdVusYJTIoN1MtDjTFelgJlO_OPToA",
  authDomain: "netflix-gpt-3ae80.firebaseapp.com",
  projectId: "netflix-gpt-3ae80",
  storageBucket: "netflix-gpt-3ae80.firebasestorage.app",
  messagingSenderId: "824850723624",
  appId: "1:824850723624:web:eee2c2f9dfd0dcd31cd61d",
  measurementId: "G-WYE1SVW22H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);