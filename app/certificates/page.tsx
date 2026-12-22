import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Award, BookOpen, ExternalLink } from "lucide-react";
import { certificates } from "./data";

export const metadata: Metadata = {
  title: "Certificates & Courses — Mohammad Yasin",
  description: "Professional certificates, completed courses, and learning milestones of Mohammad Yasin.",
  alternates: { canonical: "/certificates" },
};

export default function CertificatesPage() {
  return (
    <main className="certificates-page">
      <header className="certificates-topbar">
        <Link href="/" className="certificates-back"><ArrowLeft size={15} /> BACK TO PORTFOLIO</Link>
        <span className="certificates-topmark">Y<span>.</span></span>
        <span className="certificates-index">LEARNING ARCHIVE / 01</span>
      </header>
      <section className="certificates-hero">
        <div className="certificates-orb" aria-hidden="true" />
        <p className="section-kicker"><Award size={14} /> LEARNING, GROWTH & CREDENTIALS</p>
        <h1>Certificates <em>&amp; Courses.</em></h1>
        <p className="certificates-lead">A collection of completed courses, professional credentials, and learning milestones — documenting the skills and knowledge built along the way.</p>
        <div className="certificates-summary">
          <span><strong>{String(certificates.length).padStart(2, "0")}</strong> DOCUMENTED CREDENTIALS</span>
          <i />
          <span><strong>01</strong> CONTINUOUS LEARNING</span>
        </div>
      </section>
      <section className="certificates-content" aria-label="Certificates and courses">
        <div className="certificates-section-head">
          <div><p className="section-kicker">THE COLLECTION</p><h2>Proof of <em>progress.</em></h2></div>
          <span>{String(certificates.length).padStart(2, "0")} ITEMS</span>
        </div>
        {certificates.length > 0 ? (
          <div className="certificate-grid">
            {certificates.map((certificate, index) => (
              <article className="certificate-card" key={certificate.image + certificate.title}>
                <div className="certificate-image-wrap">
                  <Image src={certificate.image} alt={certificate.title} fill sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 30vw" />
                  <span className="certificate-number">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="certificate-card-info">
                  <span>{certificate.category || "CERTIFICATE"} · {certificate.date}</span>
                  <h3>{certificate.title}</h3>
                  <p>{certificate.issuer}</p>
                  {certificate.credentialUrl && <a href={certificate.credentialUrl} target="_blank" rel="noopener noreferrer">VERIFY CREDENTIAL <ExternalLink size={13} /></a>}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="certificates-empty">
            <div className="empty-art" aria-hidden="true">
              <div className="empty-paper"><Award size={34} /><i /><i /><i /><b>Y.</b></div>
              <span className="empty-spark spark-one">✳</span><span className="empty-spark spark-two">✦</span>
            </div>
            <div className="empty-copy">
              <span className="empty-eyebrow"><BookOpen size={14} /> THE LEARNING ARCHIVE</span>
              <h3>Every skill has a story.</h3>
              <p>Certificates and course records will appear here as they are added. This space is being prepared for verified learning milestones.</p>
              <Link href="/" className="button-primary">BACK TO HOME <ArrowUpRight size={15} /></Link>
            </div>
          </div>
        )}
      </section>
      <footer className="certificates-footer">
        <span>MOHAMMAD YASIN / LEARNING ARCHIVE</span>
        <Link href="/">RETURN TO PORTFOLIO <ArrowUpRight size={13} /></Link>
      </footer>
    </main>
  );
}
