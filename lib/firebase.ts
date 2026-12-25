import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
  authDomain: "mohammadyasin-bd.firebaseapp.com",
  projectId: "mohammadyasin-bd",
  storageBucket: "mohammadyasin-bd.firebasestorage.app",
  messagingSenderId: "403924242332",
  appId: "1:403924242332:web:72c9e7d7e1853d442e0259",
  measurementId: "G-HY5B6LLHF2",
};

if (!firebaseConfig.apiKey) {
  throw new Error("Firebase configuration missing: set NEXT_PUBLIC_FIREBASE_API_KEY in the deployment environment.");
}

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });
