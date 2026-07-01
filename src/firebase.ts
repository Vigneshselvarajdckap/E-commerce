// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC7vduYt63hoO-HKPFXceZsWZQgXxS9YYg",
  authDomain: "shopsphere-80a19.firebaseapp.com",
  projectId: "shopsphere-80a19",
  storageBucket: "shopsphere-80a19.firebasestorage.app",
  messagingSenderId: "1061223327539",
  appId: "1:1061223327539:web:fa3a525420d74d6df40046",
  measurementId: "G-68LZV221VG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Auth & Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);
// console.log(db)
export default app;