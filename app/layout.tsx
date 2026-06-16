import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://haseeb-portfolio.vercel.app"),
  title: "Haseeb Ishtiaq | AI Engineer Portfolio",
  description:
    "AI Engineer portfolio for Haseeb Ishtiaq: computer vision, LLM systems, multimodal embeddings, document intelligence, speech AI, FastAPI, Flutter, and machine learning.",
  keywords: [
    "Haseeb Ishtiaq",
    "AI Engineer",
    "Computer Vision",
    "LLM",
    "Machine Learning",
    "Deep Learning",
    "FastAPI",
    "Flutter",
    "Speech to Text",
    "OCR"
  ],
  authors: [{ name: "Haseeb Ishtiaq" }],
  creator: "Haseeb Ishtiaq",
  openGraph: {
    title: "Haseeb Ishtiaq | AI Engineer Portfolio",
    description:
      "Applied AI portfolio featuring multimodal search, document intelligence, speech AI, computer vision, and production-ready automation systems.",
    url: "https://haseeb-portfolio.vercel.app",
    siteName: "Haseeb Ishtiaq Portfolio",
    images: [{ url: "/images/haseeb-professional.jpeg", width: 1024, height: 1024 }],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Haseeb Ishtiaq | AI Engineer Portfolio",
    description: "AI Engineer building intelligent systems for documents, speech, vision, and automation.",
    images: ["/images/haseeb-professional.jpeg"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
