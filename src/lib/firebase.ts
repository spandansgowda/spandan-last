import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDPBTJ3N9-GRGvZacRg_yWXaJgpJgY7ulc",
  authDomain: "bnbnbn-859f2.firebaseapp.com",
  projectId: "bnbnbn-859f2",
  storageBucket: "bnbnbn-859f2.firebasestorage.app",
  messagingSenderId: "481229326286",
  appId: "1:481229326286:web:a5f52a6f5ff6d60917cd9f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, auth, storage };

