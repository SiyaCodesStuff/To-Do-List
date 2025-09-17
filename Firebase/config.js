// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCGpJepub8s72w9xHg_C4U6Oi88tkKVW8U",
  authDomain: "e-commerce-e2233.firebaseapp.com",
  projectId: "e-commerce-e2233",
  storageBucket: "e-commerce-e2233.firebasestorage.app",
  messagingSenderId: "647752513022",
  appId: "1:647752513022:web:75270764859a1348f7fcaf"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };