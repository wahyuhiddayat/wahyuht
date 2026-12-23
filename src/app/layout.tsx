import type { Metadata } from "next";
import { Arimo } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { generatePersonSchema, generateWebsiteSchema } from "@/lib/structured-data";
import { personalData } from "@/data/personal";

const arimo = Arimo({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: {
    default: "Wahyu Hidayat | AI, Data & Software Engineer",
    template: "%s | Wahyu Hidayat"
  },
  description: personalData.metaDescription,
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
    description: personalData.metaDescription,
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
    description: personalData.metaDescription,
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
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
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
      <body className={`${arimo.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={true}
        >
          <Navbar />
          <main className="page">{children}</main>
          <footer className="border-t border-hairline">
            <div className="page flex flex-col gap-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
              <ul className="flex flex-wrap gap-x-6">
                {personalData.socials.map(({ label, url }) => (
                  <li key={label}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="inline-block py-2 transition-colors hover:text-ink">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-6">
                <p>&copy; {new Date().getFullYear()} Wahyu Hidayat</p>
                <a href="#top" className="py-2 transition-colors hover:text-ink">
                  Back to top
                </a>
              </div>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
