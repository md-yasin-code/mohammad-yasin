import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "mohammadyasin-bd.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "mohammadyasin-bd",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "mohammadyasin-bd.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "403924242332",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:403924242332:web:72c9e7d7e1853d442e0259",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-HY5B6LLHF2",
};

/** Initialize Firebase in the browser only, never during Next.js prerender. */
export function getFirebaseServices() {
  if (typeof window === "undefined") {
    throw new Error("Firebase client services can only be initialized in the browser.");
  }
  const apiKey = firebaseConfig.apiKey.trim();
  if (!apiKey || apiKey === "ci-build-placeholder") {
    throw new Error("Firebase API key is missing. Set NEXT_PUBLIC_FIREBASE_API_KEY in Vercel and redeploy.");
  }
  const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);
  const googleProvider = new GoogleAuthProvider();
  googleProvider.setCustomParameters({ prompt: "select_account" });
  return { app, auth, db, googleProvider };
}
