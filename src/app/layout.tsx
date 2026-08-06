import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://yuktilabs.com"),
  title: {
    default: "YuktiLabs | Prove Your Skills. Not Your Attendance.",
    template: "%s | YuktiLabs",
  },
  description: "YuktiLabs is the premier online Skill Assessment & Certification Platform. Prove your expertise with timed assessments and earn instant cryptographically verified certificates.",
  keywords: ["skill assessment", "certification", "online exam", "programming test", "coding assessment", "developer skills", "verified credentials"],
  authors: [{ name: "YuktiLabs" }],
  creator: "YuktiLabs",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: "/only-logo.png",
    shortcut: "/only-logo.png",
    apple: "/only-logo.png",
  },
  openGraph: {
    title: "YuktiLabs | Prove Your Skills. Not Your Attendance.",
    description: "YuktiLabs is the premier online Skill Assessment & Certification Platform. Prove your expertise with timed assessments and earn instant cryptographically verified certificates.",
    url: "https://yuktilabs.com",
    siteName: "YuktiLabs",
    images: [
      {
        url: "/only-logo.png",
        width: 512,
        height: 512,
        alt: "YuktiLabs Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "YuktiLabs | Prove Your Skills. Not Your Attendance.",
    description: "Earn cryptographically verified skill certificates with timed proctored assessments.",
    creator: "@yuktilabs",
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
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body
        className="bg-dark text-neutral-900 font-sans antialiased selection:bg-accent selection:text-white"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
