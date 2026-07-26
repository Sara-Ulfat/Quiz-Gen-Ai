//Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";
import {getAuth} from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "web-app-3bc43.firebaseapp.com",
  projectId: "web-app-3bc43",
  storageBucket: "web-app-3bc43.firebasestorage.app",
  messagingSenderId: "377672875865",
  appId: "1:377672875865:web:2ddf11418cc2f48b009648"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db  = getFirestore(app);
export const auth = getAuth(app)