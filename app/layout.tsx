import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://pakistanbillcheck.com'),
  title: {
    default: 'Pakistan Utility Bill Checker | SNGPL Gas & MEPCO Electricity Bills',
    template: '%s | Pakistan Bill Check Hub',
  },
  description:
    'Check your SNGPL gas bill and MEPCO electricity bill online instantly. Enter your consumer number and get redirected to the official portal. Free Pakistan utility bill checker.',
  keywords: [
    'SNGPL bill check online',
    'MEPCO bill check Pakistan',
    'gas bill consumer number check',
    'electricity bill calculator Pakistan',
    'SNGPL online bill',
    'MEPCO electricity bill online',
    'Pakistan utility bill check',
    'sui gas bill check',
  ],
  authors: [{ name: 'Pakistan Bill Check Hub' }],
  creator: 'Pakistan Bill Check Hub',
  publisher: 'Pakistan Bill Check Hub',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: 'https://pakistanbillcheck.com',
    siteName: 'Pakistan Bill Check Hub',
    title: 'Pakistan Utility Bill Checker | SNGPL Gas & MEPCO Electricity',
    description:
      'Check SNGPL Gas and MEPCO Electricity bills online instantly. Safe redirects to official portals. Free calculator & guides.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Pakistan Bill Check Hub' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pakistan Utility Bill Checker | SNGPL & MEPCO',
    description: 'Check your utility bills online. SNGPL Gas + MEPCO Electricity. Official portal redirects.',
  },
  alternates: {
    canonical: 'https://pakistanbillcheck.com',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#2563eb',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* AdSense placeholder — replace with your pub-id */}
        {/* <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossOrigin="anonymous" /> */}
      </head>
      <body className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
