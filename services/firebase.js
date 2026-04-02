import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyC00K2-TsB9GgxwVfW0mQhKFAsbEfD2lq4",
  authDomain: "stock-facil-f83ca.firebaseapp.com",
  projectId: "stock-facil-f83ca",
  storageBucket: "stock-facil-f83ca.firebasestorage.app",
  messagingSenderId: "172617108728",
  appId: "1:172617108728:web:d9c461d933d30a7ed27f0d",
  measurementId: "G-B38R6ZCZT1",
  databaseURL: "https://stock-facil-f83ca-default-rtdb.firebaseio.com"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);
export const storage = getStorage(app);

console.log("✅ Firebase conectado correctamente");