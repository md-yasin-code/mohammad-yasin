"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileDown, ShieldCheck } from "lucide-react";
import {
  getRedirectResult,
  onAuthStateChanged,
  signInAnonymously,
  signInWithPopup,
  signInWithRedirect,
} from "firebase/auth";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { getFirebaseServices } from "@/lib/firebase";

const CV_FILE = "/assets/Mohammad_Yasin_Professional_CV_With_Photo.pdf";
const CV_DETAILS_KEY = "cv-download-details";

type DownloadDetails = {
  name: string;
  email: string;
  phone: string;
  method: "form" | "google";
};

function downloadCv() {
  const anchor = document.createElement("a");
  anchor.href = CV_FILE;
  anchor.download = "Mohammad_Yasin_Professional_CV.pdf";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

async function saveDownload(details: DownloadDetails, uid: string) {
  const { app, db } = getFirebaseServices();
  const docRef = await addDoc(collection(db, "cv_downloads"), {
    ...details,
    uid,
    createdAt: serverTimestamp(),
    consentVersion: "2026-12-25",
  });
  return { documentId: docRef.id, projectId: app.options.projectId };
}

function firebaseErrorMessage(error: unknown) {
  const issue = error as { code?: string; message?: string };
  const code = issue?.code || "unknown";
  const messages: Record<string, string> = {
    "auth/api-key-not-valid": "Firebase API Key গ্রহণ করা হয়নি। Vercel-এর Production Environment-এ NEXT_PUBLIC_FIREBASE_API_KEY-এর Value সঠিক Firebase Web App apiKey কি না যাচাই করে Redeploy করুন।",
    "auth/invalid-api-key": "Firebase API Key সঠিক নয়। Firebase Console-এর Web App Config থেকে apiKey কপি করে Vercel-এ বসান।",
    "auth/operation-not-allowed": "Firebase Authentication-এ Anonymous sign-in চালু নেই। Authentication → Sign-in method থেকে Anonymous Enable করুন।",
    "auth/unauthorized-domain": "mohammadyasin.vercel.app ডোমেইনটি Firebase Authentication → Settings → Authorized domains-এ যোগ করুন।",
    "auth/popup-blocked": "ব্রাউজার Google sign-in popup আটকে দিয়েছে। আবার চেষ্টা করুন; মোবাইলে Redirect ব্যবহার করা হবে।",
    "auth/popup-closed-by-user": "Google sign-in popup বন্ধ করা হয়েছে। আবার চেষ্টা করুন।",
    "permission-denied": "Firestore Rules ডেটা সংরক্ষণ অনুমোদন করেনি। Firebase Console-এ firestore.rules Publish হয়েছে কি না যাচাই করুন।",
    "firestore/permission-denied": "Firestore Rules ডেটা সংরক্ষণ অনুমোদন করেনি। Firebase Console-এ firestore.rules Publish হয়েছে কি না যাচাই করুন।",
    unavailable: "Firestore সাময়িকভাবে সংযোগ পাচ্ছে না। ইন্টারনেট পরীক্ষা করে আবার চেষ্টা করুন।",
    "auth/network-request-failed": "Firebase-এর সঙ্গে নেটওয়ার্ক সংযোগ ব্যর্থ হয়েছে।",
  };
  return {
    code,
    message: messages[code] || issue?.message || "অজানা Firebase সমস্যা। Firebase Console-এর Configuration পরীক্ষা করুন।",
  };
}

export default function CvPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState(false);
  const [readyToDownload, setReadyToDownload] = useState(false);
  const redirectHandled = useRef(false);

  useEffect(() => {
    if (redirectHandled.current) return;
    redirectHandled.current = true;

    const finishRedirectSignIn = async () => {
      const pending = window.sessionStorage.getItem("cv-download-consent") === "yes";
      if (!pending) return;

      setBusy(true);
      setStatus("Google sign-in যাচাই করা হচ্ছে…");
      setError(false);

      try {
        const { auth } = getFirebaseServices();
        const redirectResult = await getRedirectResult(auth);

        // Wait for Firebase Auth to restore the signed-in user after redirect.
        const restoredUser = await new Promise<import("firebase/auth").User | null>((resolve) => {
          const unsubscribe = onAuthStateChanged(auth, (user) => {
            unsubscribe();
            resolve(user);
          }, () => {
            unsubscribe();
            resolve(null);
          });
        });
        const user = redirectResult?.user ?? restoredUser;

        if (!user) {
          window.sessionStorage.removeItem("cv-download-consent");
          setStatus("Google পেজ থেকে ফিরে এসেছেন, কিন্তু Firebase-এ কোনো signed-in user পাওয়া যায়নি। Authentication redirect সম্পূর্ণ হয়নি। আবার Google দিয়ে চেষ্টা করুন।");
          setError(true);
          setReadyToDownload(false);
          return;
        }

        const pendingDetails = window.sessionStorage.getItem(CV_DETAILS_KEY);
        if (!pendingDetails) {
          throw new Error("আপনার ফর্মের তথ্য পাওয়া যায়নি। অনুগ্রহ করে তিনটি তথ্য আবার লিখে Google দিয়ে চেষ্টা করুন।");
        }
        const details = JSON.parse(pendingDetails) as DownloadDetails;
        setStatus("Google sign-in সফল। আপনার দেওয়া তিনটি তথ্য Firestore-এ সংরক্ষণ করা হচ্ছে…");
        const saved = await saveDownload(details, user.uid);

        window.sessionStorage.removeItem(CV_DETAILS_KEY);
        window.sessionStorage.removeItem("cv-download-consent");
        console.info("CV details saved:", { projectId: saved.projectId, collection: "cv_downloads", documentId: saved.documentId });
        setStatus("তথ্য Firestore-এ সংরক্ষিত হয়েছে (Project: " + saved.projectId + ", Record: …" + saved.documentId.slice(-6) + ")। CV ডাউনলোড শুরু হচ্ছে।");
        setError(false);
        setReadyToDownload(true);
        downloadCv();
      } catch (authOrSaveError) {
        const issue = firebaseErrorMessage(authOrSaveError);
        console.error("Google redirect / Firestore save failed:", authOrSaveError);
        setStatus(`Google sign-in বা তথ্য সংরক্ষণ ব্যর্থ (${issue.code})। ${issue.message} তথ্য সংরক্ষণ না হওয়ায় CV ডাউনলোড বন্ধ আছে।`);
        setError(true);
        setReadyToDownload(false);
      } finally {
        window.sessionStorage.removeItem("cv-download-consent");
        setBusy(false);
      }
    };

    void finishRedirectSignIn();
  }, []);

  const saveAndContinue = async (details: DownloadDetails, uid: string) => {
    try {
      const saved = await saveDownload(details, uid);
      console.info("CV details saved:", { projectId: saved.projectId, collection: "cv_downloads", documentId: saved.documentId });
      setStatus("তথ্য Firestore-এ সংরক্ষিত হয়েছে (Project: " + saved.projectId + ", Record: …" + saved.documentId.slice(-6) + ")। CV ডাউনলোড শুরু হচ্ছে।");
      setError(false);
      setReadyToDownload(true);
      downloadCv();
    } catch (saveError) {
      const issue = firebaseErrorMessage(saveError);
      console.error("CV Firestore save failed:", saveError);
      setStatus(`তথ্য সংরক্ষণ ব্যর্থ (${issue.code})। ${issue.message} তথ্য সংরক্ষণ না হওয়ায় CV ডাউনলোড বন্ধ আছে।`);
      setError(true);
      setReadyToDownload(false);
    }
  };

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("");
    setError(false);
    setReadyToDownload(false);

    if (!consent) {
      setStatus("CV ডাউনলোডের আগে Privacy Notice-এ সম্মতি দিন।");
      setError(true);
      return;
    }

    setBusy(true);
    try {
      const { auth } = getFirebaseServices();
      const credential = await signInAnonymously(auth);
      await saveAndContinue({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        method: "form",
      }, credential.user.uid);
    } catch (authError) {
      const issue = firebaseErrorMessage(authError);
      console.error("CV anonymous sign-in failed:", authError);
      setStatus(`Authentication ব্যর্থ (${issue.code})। ${issue.message} তথ্য সংরক্ষণ না হওয়ায় CV ডাউনলোড বন্ধ আছে।`);
      setError(true);
      setReadyToDownload(false);
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setStatus("");
    setError(false);
    setReadyToDownload(false);

    if (!consent) {
      setStatus("Google দিয়ে চালিয়ে যাওয়ার আগে Privacy Notice-এ সম্মতি দিন।");
      setError(true);
      return;
    }

    const details: DownloadDetails = { name: name.trim(), email: email.trim().toLowerCase(), phone: phone.trim(), method: "google" };
    if (!details.name || !details.email || !details.phone) {
      setStatus("Google দিয়ে চালিয়ে যাওয়ার আগে নাম, ইমেইল ও ফোন নম্বর—তিনটি ঘরই পূরণ করুন।");
      setError(true);
      return;
    }
    setBusy(true);
    try {
      const { auth, googleProvider } = getFirebaseServices();
      window.sessionStorage.setItem(CV_DETAILS_KEY, JSON.stringify(details));
      window.sessionStorage.setItem("cv-download-consent", "yes");

      // Prefer popup on mobile and desktop. Firebase documents redirect-flow
      // failures in browsers that partition or block third-party storage.
      let result;
      try {
        result = await signInWithPopup(auth, googleProvider);
      } catch (popupError) {
        const popupCode = (popupError as { code?: string })?.code;
        if (popupCode === "auth/popup-blocked" || popupCode === "auth/operation-not-supported-in-this-environment") {
          // Keep the consent marker for the redirect-return handler.
          await signInWithRedirect(auth, googleProvider);
          return;
        }
        throw popupError;
      }

      window.sessionStorage.removeItem("cv-download-consent");
      window.sessionStorage.removeItem(CV_DETAILS_KEY);
      await saveAndContinue(details, result.user.uid);
    } catch (authError) {
      window.sessionStorage.removeItem("cv-download-consent");
      window.sessionStorage.removeItem(CV_DETAILS_KEY);
      const issue = firebaseErrorMessage(authError);
      console.error("Google sign-in failed:", authError);
      setStatus(`Google sign-in ব্যর্থ (${issue.code})। ${issue.message}`);
      setError(true);
      setReadyToDownload(false);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="cv-page">
      <div className="cv-shell">
        <Link href="/" className="cv-back"><ArrowLeft size={14}/> BACK TO PORTFOLIO</Link>
        <header className="cv-heading">
          <p className="section-kicker"><FileDown size={14}/> PROFESSIONAL PROFILE</p>
          <h1>Explore my <em>CV.</em></h1>
          <p>Get a closer look at my professional background, education, projects, and skills. Share your details or continue with your Google account.</p>
        </header>

        <section className="cv-panel" aria-labelledby="cv-form-title">
          <div className="cv-panel-head">
            <h2 id="cv-form-title">Download professional CV</h2>
            <span><ShieldCheck size={13}/> SECURE DOWNLOAD</span>
          </div>
          <form onSubmit={handleFormSubmit}>
            <div className="cv-fields">
              <label>YOUR NAME
                <input name="name" autoComplete="name" placeholder="Enter your full name" value={name} onChange={event => setName(event.target.value)} required maxLength={100}/>
              </label>
              <label>EMAIL ADDRESS
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={event => setEmail(event.target.value)} required maxLength={160}/>
              </label>
              <label>PHONE NUMBER
                <input name="phone" type="tel" autoComplete="tel" placeholder="+880 1XXXXXXXXX" value={phone} onChange={event => setPhone(event.target.value)} required maxLength={30}/>
              </label>
            </div>
            <label className="cv-consent">
              <input type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)}/>
              <span>I agree that my name, email address, and phone number may be stored to record this CV download. I have read the <Link href="/privacy">privacy notice</Link>.</span>
            </label>
            <button className="button-primary cv-submit" type="submit" disabled={busy || !consent}>
              <ShieldCheck size={16}/> {busy ? "SAVING..." : "SAVE DETAILS & CONTINUE"} <ArrowUpRight size={15}/>
            </button>
          </form>

          <div className="cv-divider">OR CONTINUE WITH GOOGLE</div>
          <button className="cv-google" type="button" onClick={handleGoogleSignIn} disabled={busy || !consent}>
            <svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.47-4.73 7.16l7.73 6C44.45 37.88 46.98 31.7 46.98 24.55Z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.55 2.56 10.78l7.97-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.92-5.82l-7.73-6c-2.14 1.44-4.88 2.3-8.19 2.3-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/></svg>
            {busy ? "CONNECTING..." : "CONTINUE WITH GOOGLE"}
          </button>

          {readyToDownload && (
            <button className="button-primary cv-submit cv-ready-download" type="button" onClick={downloadCv}>
              <FileDown size={16}/> DOWNLOAD YOUR CV <ArrowUpRight size={15}/>
            </button>
          )}
          <p className="cv-status" role="status" aria-live="polite" data-error={error}>{status}</p>
          <p className="cv-privacy-note">Your details are used only to record CV downloads. Visitors cannot read other visitors’ records. Google sign-in supplies your name and email; it may not supply a phone number.</p>
        </section>
        <footer className="cv-footer"><span>MOHAMMAD YASIN / PROFESSIONAL CV</span><Link href="/">RETURN TO HOME <ArrowUpRight size={12}/></Link></footer>
      </div>
    </main>
  );
}
