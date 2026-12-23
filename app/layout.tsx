import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "@/components/smooth-scroll";
import MotionExperience from "@/components/motion-experience";
import SiteNavigation from "@/components/site-navigation";

const siteUrl = "https://mohammadyasin.vercel.app";
const personSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": siteUrl + "/#person",
      name: "Mohammad Yasin",
      alternateName: ["Mohammad Yasin Developer", "Mohammad Yasin Bangladesh"],
      image: siteUrl + "/assets/images/yasin1.png",
      url: siteUrl + "/",
      jobTitle: "Full-stack Web Developer",
      description: "Full-stack web developer and digital product builder based in Dhaka, Bangladesh.",
      sameAs: ["https://github.com/md-yasin-code", "https://nextit-bd.web.app/"],
      knowsAbout: ["Web development", "React", "Next.js", "TypeScript", "Firebase", "Search engine optimization"]
    },
    {
      "@type": "WebSite",
      "@id": siteUrl + "/#website",
      name: "Mohammad Yasin — Developer & Digital Builder",
      url: siteUrl + "/",
      inLanguage: "en",
      publisher: { "@id": siteUrl + "/#person" }
    }
  ]
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mohammad Yasin | Full-Stack Developer & Digital Builder",
    template: "%s | Mohammad Yasin"
  },
  applicationName: "Mohammad Yasin Portfolio",
  authors: [{ name: "Mohammad Yasin", url: siteUrl }],
  creator: "Mohammad Yasin",
  publisher: "Mohammad Yasin",
  description: "Mohammad Yasin is a full-stack web developer and digital product builder from Dhaka, Bangladesh. Explore selected projects, technical skills, experience, and learning credentials.",
  keywords: [
    "Mohammad Yasin", "Mohammad Yasin developer", "Mohammad Yasin Bangladesh",
    "Bangladesh web developer", "Full-stack developer Bangladesh", "Next.js developer",
    "React developer", "TypeScript developer", "Web application developer", "NEXTit-BD"
  ],
  verification: {
    google: "3Y0xFqRjwXPVYK0mcqHHB4cUgm1kVCmAceDeSKIx9gY"
  },
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/assets/images/yasin1.png", type: "image/png" }],
    apple: [{ url: "/assets/images/yasin1.png" }]
  },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 }
  },
  openGraph: {
    type: "website",
    url: siteUrl + "/",
    siteName: "Mohammad Yasin Portfolio",
    title: "Mohammad Yasin | Full-Stack Developer & Digital Builder",
    description: "Selected web projects, digital products, experience, and learning credentials by Mohammad Yasin.",
    locale: "en_US",
    images: [{ url: "/images/og-image.jpg", alt: "Mohammad Yasin — Full-stack developer and digital builder" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammad Yasin | Full-Stack Developer",
    description: "Full-stack developer and digital product builder from Bangladesh.",
    images: [{ url: "/images/og-image.jpg", alt: "Mohammad Yasin — Full-stack developer and digital builder" }]
  }
};

export const viewport: Viewport = { themeColor: "#090a0f", colorScheme: "light dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <SiteNavigation />
        <MotionExperience />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
