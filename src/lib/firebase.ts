import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY || process.env.VITE_FIREBASE_API_KEY || "AIzaSyDPBTJ3N9-GRGvZacRg_yWXaJgpJgY7ulc",
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || "bnbnbn-859f2.firebaseapp.com",
  projectId: process.env.FIREBASE_PROJECT_ID || "bnbnbn-859f2",
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "bnbnbn-859f2.firebasestorage.app",
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "481229326286",
  appId: process.env.FIREBASE_APP_ID || "1:481229326286:web:a5f52a6f5ff6d60917cd9f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, auth, storage };

