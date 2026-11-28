import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { generatePersonSchema, generateWebsiteSchema } from "@/lib/structured-data";
import { personalData } from "@/data/personal";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Wahyu Hidayat | AI, Data & Software Engineer",
    template: "%s | Wahyu Hidayat"
  },
  description: "Computer Science graduate from Universitas Indonesia specializing in Data Science, Machine Learning, and AI. Building intelligent solutions with clean code and practical insights.",
  keywords: [
    "Wahyu Hidayat",
    "Data Scientist", 
    "Machine Learning Engineer",
    "Computer Science",
    "Universitas Indonesia",
    "AI",
    "Data Engineering",
    "Business Intelligence",
    "Jakarta",
    "Indonesia"
  ],
  authors: [{ name: "Wahyu Hidayat", url: personalData.siteUrl }],
  creator: "Wahyu Hidayat",
  publisher: "Wahyu Hidayat",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(personalData.siteUrl),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: personalData.siteUrl,
    title: 'Wahyu Hidayat | AI, Data & Software Engineer',
    description: 'Computer Science graduate from Universitas Indonesia specializing in Data Science, Machine Learning, and AI. Building intelligent solutions with clean code and practical insights.',
    siteName: 'Wahyu Hidayat Portfolio',
    images: [
      {
        url: '/images/profile/portrait.jpg',
        width: 1200,
        height: 630,
        alt: 'Wahyu Hidayat - Data Scientist & Machine Learning Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wahyu Hidayat | AI, Data & Software Engineer',
    description: 'Computer Science graduate from Universitas Indonesia specializing in Data Science, Machine Learning, and AI.',
    images: ['/images/profile/portrait.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

/** Wraps the portfolio in its shared navigation, content shell, and footer. */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generatePersonSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateWebsiteSchema()),
          }}
        />
      </head>
      <body className={`${plexSans.variable} ${plexMono.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={true}
        >
          <Navbar />
          <main className="max-w-[1600px] mx-auto px-6 lg:px-8 py-8 min-h-screen">{children}</main>
          <footer className="max-w-[1600px] mx-auto px-6 lg:px-8 py-8 border-t border-hairline flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <a
                href="https://github.com/wahyuhiddayat"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted hover:text-accent transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/wahyyuht/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted hover:text-accent transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://open.spotify.com/user/wahyuuhidaayat"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted hover:text-accent transition-colors"
              >
                Spotify
              </a>
              <a
                href="https://www.instagram.com/wahyyuht/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted hover:text-accent transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://wahyuuhidaayat.medium.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted hover:text-accent transition-colors"
              >
                Medium
              </a>
            </div>
            <div className="flex items-center gap-6 font-mono text-xs text-muted">
              <p>&copy; {new Date().getFullYear()} Wahyu Hidayat</p>
              <a href="#home" className="hover:text-accent transition-colors">
                Back to top &uarr;
              </a>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
