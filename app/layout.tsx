import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nobibi — Asian-Inspired Artisan Desserts | Southern California",
  description:
    "Handcrafted soft serve, mochi, and boba from 20+ locations across Southern California. Dream Cloud, Ninja, D'Or and more. Find your nearest Nobibi.",
  keywords: [
    "Nobibi",
    "soft serve",
    "dessert",
    "Asian dessert",
    "ice cream",
    "boba",
    "Southern California",
    "Chino Hills",
  ],
  openGraph: {
    title: "Nobibi — Dream. Craft. Indulge.",
    description:
      "Asian-inspired artisan desserts, handcrafted daily in Southern California. 20+ locations.",
    type: "website",
    locale: "en_US",
    siteName: "Nobibi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nobibi — Dream. Craft. Indulge.",
    description:
      "Asian-inspired artisan desserts, handcrafted daily in Southern California.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${dmSans.variable} antialiased`}
    >
      <body className="min-h-screen overflow-x-hidden">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
