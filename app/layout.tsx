import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rizki Habibi - Full Stack Developer",
  description:
    "Portfolio profesional Rizki Habibi - Full Stack Developer, Web Developer, Digital Creator. Spesialisasi Laravel, Next.js, React, PHP, MySQL, Tailwind CSS.",
  keywords: [
    "Rizki Habibi",
    "Web Developer",
    "Full Stack Developer",
    "Laravel",
    "Next.js",
    "React",
    "Portfolio",
    "Jember",
  ],
  authors: [{ name: "Rizki Habibi" }],
  creator: "Rizki Habibi",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#1F2937" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
