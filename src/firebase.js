// Import Firebase SDK functions
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAJFXU4X7gulqq48nQyuSB4LI5Oa4Gv2mE",
  authDomain: "blog-app-63052.firebaseapp.com",
  projectId: "blog-app-63052",
  databaseURL: "https://blog-app-63052-default-rtdb.firebaseio.com",
  storageBucket: "blog-app-63052.firebasestorage.app",
  messagingSenderId: "1026385824669",
  appId: "1:1026385824669:web:a5ec2b7519fbb358ac3d74",
  measurementId: "G-7J7LJ05860"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Export db
export { db };
export const database = getDatabase(app);

