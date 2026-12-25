import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Professional CV",
  description: "View and download Mohammad Yasin's professional CV, including his experience, education, projects, and skills.",
  alternates: { canonical: "/cv" },
  openGraph: {
    title: "Professional CV — Mohammad Yasin",
    description: "Explore Mohammad Yasin's professional background and download his CV.",
    url: "https://mohammadyasin.vercel.app/cv",
    type: "website",
  },
};

export default function CvLayout({ children }: { children: React.ReactNode }) {
  return children;
}
