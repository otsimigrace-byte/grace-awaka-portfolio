import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Grace Awaka | Creative Strategist & Brand Designer',
  description: 'Premium portfolio of Grace Awaka Otsimi—a creative strategist and brand designer specializing in brand strategy, visual identity, packaging design, and digital communications. Based in Nairobi, Kenya.',
  keywords: ['brand design', 'creative strategy', 'packaging design', 'visual identity', 'marketing', 'Kenya', 'designer'],
  authors: [{ name: 'Grace Awaka Otsimi' }],
  creator: 'Grace Awaka Otsimi',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://graceawaka.com',
    siteName: 'Grace Awaka - Creative Strategist & Brand Designer',
    title: 'Grace Awaka | Creative Strategist & Brand Designer',
    description: 'Crafting thoughtful brand strategies and visual identities that resonate with purpose. Based in Nairobi, Kenya, working globally.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Grace Awaka Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Grace Awaka | Creative Strategist & Brand Designer',
    description: 'Premium portfolio showcasing brand strategy, visual identity, and creative design work.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
