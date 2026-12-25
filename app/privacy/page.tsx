import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "Privacy notice for the professional CV download form.",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <main className="cv-page">
      <div className="cv-shell">
        <Link href="/cv" className="cv-back"><ArrowLeft size={14}/> BACK TO CV DOWNLOAD</Link>
        <header className="cv-heading">
          <p className="section-kicker">PRIVACY &amp; DATA USE</p>
          <h1>Privacy <em>notice.</em></h1>
          <p>This notice explains how information is handled when you request Mohammad Yasin’s professional CV.</p>
        </header>
        <section className="cv-panel">
          <h2>Information collected</h2>
          <p className="cv-privacy-note">If you use the form, your name, email address, and phone number are saved. If you continue with Google, the name and email address returned by Google are saved; a phone number is saved only if Google provides one.</p>
          <h2>Purpose and storage</h2>
          <p className="cv-privacy-note">The information is used only to maintain a record of CV downloads and is stored in the Firebase Cloud Firestore project configured for this website.</p>
          <h2>Access and retention</h2>
          <p className="cv-privacy-note">The public website does not provide a way to view other visitors’ records. The site owner may access the records through the Firebase project and should delete them when they are no longer needed.</p>
          <h2>Your choice</h2>
          <p className="cv-privacy-note">Sharing details is optional. You can leave this page without submitting the form. By selecting the consent checkbox and continuing, you agree to the storage described above.</p>
        </section>
      </div>
    </main>
  );
}
