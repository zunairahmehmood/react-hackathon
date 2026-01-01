import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAWdcvxQCeXJTw5GPEuVjCbPI49MoEtpFk",
  authDomain: "hackathon-4a97c.firebaseapp.com",
  projectId: "hackathon-4a97c",
  storageBucket: "hackathon-4a97c.firebasestorage.app",
  messagingSenderId: "416408251552",
  appId: "1:416408251552:web:bb0a7a89c43b00d7a0edc5",
  measurementId: "G-EE0M1T5VZX"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);