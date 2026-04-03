

// firebase.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDNelUE1hRz5xXep_y0B0VsRar8_gAa_N4",
  authDomain: "tuyendung-2025.firebaseapp.com",
  projectId: "tuyendung-2025",
  storageBucket: "tuyendung-2025.firebasestorage.app",
  messagingSenderId: "528190174642",
  appId: "1:528190174642:web:22eadda1c73016d4c0e0ab",
  measurementId: "G-86DXCRRFFM",

  databaseURL: "https://tuyendung-2025-default-rtdb.asia-southeast1.firebasedatabase.app/"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
