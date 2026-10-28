
import type { Metadata } from "next";
import "./globals.css";

// Pengaturan SEO Website
export const metadata: Metadata = {
  title: "Your Company | Creative & Event Services",

  description:
    "Perusahaan penyedia layanan kreatif, event management, talent, dan brand experience yang profesional dan inovatif.",

  keywords: [
    "Company Profile",
    "Event Organizer",
    "Event Management",
    "Creative Agency",
    "Talent Management",
    "Brand Experience",
  ],

  robots: {
    index: true,
    follow: true,
  },
};

// Layout utama website
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
