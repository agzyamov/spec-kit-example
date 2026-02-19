import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { navLinks } from '@/data/navigation';
import { host } from '@/data/host';

export const metadata: Metadata = {
  title: 'The Stack — A Software Development Podcast',
  description:
    'A podcast about the technologies, decisions, and ideas that shape how software gets built. New episodes every Thursday.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <Navbar links={navLinks} />
        <main id="main" className="page-content">
          {children}
        </main>
        <Footer links={navLinks} socialLinks={host.socialLinks} />
      </body>
    </html>
  );
}

