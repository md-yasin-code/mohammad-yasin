import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, BookOpen, ExternalLink, ShieldCheck } from "lucide-react";
import { certificates, learningPlatforms } from "./data";

export const metadata: Metadata = {
  title: "Certificates & Courses",
  description: "Explore Mohammad Yasin's completed courses, learning milestones, and credentials from international institutions and learning platforms.",
  alternates: { canonical: "/certificates" },
  openGraph: {
    title: "Certificates & Courses — Mohammad Yasin",
    description: "A curated archive of completed courses, credentials, and continuous learning.",
    url: "https://mohammadyasin.vercel.app/certificates",
    type: "website",
  },
};

export default function CertificatesPage() {
  return (
    <main className="certificates-page">
      <section className="certificates-hero">
        <div className="certificates-orb" aria-hidden="true" />
        <p className="section-kicker"><Award size={14} /> LEARNING, GROWTH & CREDENTIALS</p>
        <h1>Certificates <em>&amp; Courses.</em></h1>
        <p className="certificates-lead">A considered record of completed learning, institutional programmes, and skills developed through continuous study.</p>
        <div className="certificates-summary">
          <span><strong>{String(certificates.length).padStart(2, "0")}</strong> DOCUMENTED CREDENTIALS</span>
          <i />
          <span><strong>04</strong> LEARNING SOURCES</span>
        </div>
      </section>

      <section className="certificates-content" aria-label="Certificates and courses">
        <div className="certificates-section-head">
          <div><p className="section-kicker">THE COLLECTION</p><h2>Proof of <em>progress.</em></h2></div>
          <span>{String(certificates.length).padStart(2, "0")} ITEMS</span>
        </div>
        <div className="certificate-grid">
          {certificates.map((certificate, index) => (
            <details className="certificate-card" key={certificate.title}>
              <summary className="certificate-summary">
                <span className="certificate-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="certificate-card-info">
                  <span>{certificate.category || "CERTIFICATE"} <i>·</i> {certificate.date}</span>
                  <strong>{certificate.title}</strong>
                  <small>{certificate.issuer}</small>
                  <span className="certificate-open-label"><span className="closed-label">VIEW CREDENTIAL DETAILS</span><span className="opened-label">HIDE CREDENTIAL DETAILS</span><ArrowUpRight size={14} /></span>
                </span>
              </summary>
              <div className="certificate-detail">
                <div className="certificate-detail-heading">
                  <span className="certificate-source-mark"><ShieldCheck size={17}/></span>
                  <div><small>ISSUING ORGANIZATION</small><strong>{certificate.issuer}</strong></div>
                </div>
                <div className="certificate-image-wrap">
                  <Image src={certificate.image} alt={`Certificate: ${certificate.title}`} fill sizes="(max-width: 700px) 90vw, (max-width: 1100px) 44vw, 34vw" />
                </div>
                <div className="certificate-source-links">
                  {certificate.courseUrl && <a href={certificate.courseUrl} target="_blank" rel="noopener noreferrer">COURSE INFORMATION <ExternalLink size={13}/></a>}
                  {certificate.issuerUrl && <a href={certificate.issuerUrl} target="_blank" rel="noopener noreferrer">OFFICIAL INSTITUTION <ExternalLink size={13}/></a>}
                  {certificate.credentialUrl && <a href={certificate.credentialUrl} target="_blank" rel="noopener noreferrer">VERIFY CREDENTIAL <ExternalLink size={13}/></a>}
                </div>
                <p className="certificate-detail-note">The certificate image is displayed as supporting documentation. Official course and institution links are provided where an appropriate source is available.</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="learning-sources" aria-labelledby="learning-sources-title">
        <div className="learning-sources-heading">
          <p className="section-kicker"><BookOpen size={14}/> LEARNING ECOSYSTEM</p>
          <h2 id="learning-sources-title">Platforms &amp; <em>institutions.</em></h2>
          <p>Learning sources represented across my academic and independent learning journey.</p>
        </div>
        <div className="learning-source-grid">
          {learningPlatforms.map((platform, index) => (
            <a className="learning-source-card" href={platform.url} target="_blank" rel="noopener noreferrer" key={platform.name}>
              <span className="learning-source-index">0{index + 1}</span>
              <strong>{platform.name}</strong>
              <small>{platform.label}</small>
              <ArrowUpRight size={16}/>
            </a>
          ))}
        </div>
      </section>

      <footer className="certificates-footer">
        <span>MOHAMMAD YASIN / LEARNING ARCHIVE</span>
        <Link href="/">RETURN TO PORTFOLIO <ArrowUpRight size={13} /></Link>
      </footer>
    </main>
  );
}
