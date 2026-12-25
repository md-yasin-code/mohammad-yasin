"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileDown, ShieldCheck } from "lucide-react";
import { signInAnonymously, signInWithPopup } from "firebase/auth";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { auth, db, googleProvider } from "@/lib/firebase";

const CV_FILE = "/assets/Mohammad_Yasin_Professional_CV_With_Photo.pdf";

type DownloadDetails = { name: string; email: string; phone: string; method: "form" | "google" };

async function saveDownload(details: DownloadDetails, uid: string) {
  await addDoc(collection(db, "cv_downloads"), {
    ...details,
    uid,
    createdAt: serverTimestamp(),
    consentVersion: "2026-12-25",
  });
}

function downloadCv() {
  const anchor = document.createElement("a");
  anchor.href = CV_FILE;
  anchor.download = "Mohammad_Yasin_Professional_CV.pdf";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

export default function CvPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState(false);

  const completeDownload = async (details: DownloadDetails, uid: string) => {
    await saveDownload(details, uid);
    downloadCv();
    setStatus("Your details were saved securely. Your CV download should begin now.");
    setError(false);
  };

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("");
    setError(false);
    if (!consent) {
      setStatus("Please agree to the privacy notice before continuing.");
      setError(true);
      return;
    }
    setBusy(true);
    try {
      const credential = await signInAnonymously(auth);
      await completeDownload({ name: name.trim(), email: email.trim().toLowerCase(), phone: phone.trim(), method: "form" }, credential.user.uid);
    } catch (err) {
      console.error("CV form download failed:", err);
      setStatus("We couldn't save your details. Please check that Firestore and Anonymous sign-in are enabled, then try again.");
      setError(true);
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setStatus("");
    setError(false);
    if (!consent) {
      setStatus("Please agree to the privacy notice before continuing with Google.");
      setError(true);
      return;
    }
    setBusy(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await completeDownload({
        name: result.user.displayName || "Google user",
        email: result.user.email || "",
        phone: result.user.phoneNumber || "",
        method: "google",
      }, result.user.uid);
    } catch (err) {
      console.error("Google CV download failed:", err);
      setStatus("Google sign-in or saving failed. Please check the Google provider, Firestore database, and authorised domain in Firebase.");
      setError(true);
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
          <p>Get a closer look at my professional background, education, projects, and skills. Choose to share your details or continue securely with your Google account.</p>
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
              <FileDown size={16}/> {busy ? "PLEASE WAIT..." : "DOWNLOAD CV"} <ArrowUpRight size={15}/>
            </button>
          </form>

          <div className="cv-divider">OR CONTINUE WITHOUT A FORM</div>
          <button className="cv-google" type="button" onClick={handleGoogleSignIn} disabled={busy || !consent}>
            <svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.47-4.73 7.16l7.73 6C44.45 37.88 46.98 31.7 46.98 24.55Z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.55 2.56 10.78l7.97-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.92-5.82l-7.73-6c-2.14 1.44-4.88 2.3-8.19 2.3-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/></svg>
            {busy ? "CONNECTING..." : "CONTINUE WITH GOOGLE"}
          </button>
          <p className="cv-status" role="status" aria-live="polite" data-error={error}>{status}</p>
          <p className="cv-privacy-note">Your details are used only to record CV downloads. The download log is write-only from this page; visitors cannot browse or retrieve other people’s information. Google sign-in uses the name and email supplied by Google. A phone number is not provided by Google unless it is available on the account.</p>
        </section>
        <footer className="cv-footer"><span>MOHAMMAD YASIN / PROFESSIONAL CV</span><Link href="/">RETURN TO HOME <ArrowUpRight size={12}/></Link></footer>
      </div>
    </main>
  );
}
