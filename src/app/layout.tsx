import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://kareem-mohamed.vercel.app"),
  title: "Kareem Mohamed | Mobile Application Developer — Flutter, Android & iOS",
  description:
    "Portfolio of Kareem Mohamed, Mobile Software Engineer with 3 years of experience building and publishing production Flutter, Kotlin/Jetpack Compose, and iOS applications across Egypt and the GCC.",
  keywords: [
    "Kareem Mohamed",
    "Mobile Application Developer",
    "Mobile Software Engineer",
    "Flutter Developer",
    "Dart",
    "Kotlin",
    "Jetpack Compose",
    "SwiftUI",
    "Clean Architecture",
    "BLoC",
    "Cubit",
    "Cairo Egypt",
    "Saudi Arabia Mobile Developer",
  ],
  authors: [{ name: "Kareem Mohamed" }],
  creator: "Kareem Mohamed",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Kareem Mohamed — Mobile Application Developer",
    description:
      "Production Flutter, Native Android (Kotlin & Jetpack Compose), and iOS developer. Explore published apps including Jiran, Cafista, ParaJob, and Islamy.",
    siteName: "Kareem Mohamed Portfolio",
    images: [
      {
        url: "/images/profile/kareem-portrait.jpg",
        width: 1400,
        height: 1750,
        alt: "Kareem Mohamed — Mobile Application Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kareem Mohamed — Mobile Application Developer",
    description:
      "Flutter, Native Android (Kotlin & Jetpack Compose), and iOS Developer building scalable production mobile apps.",
    images: ["/images/profile/kareem-portrait.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('km-theme');
    if (saved === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
