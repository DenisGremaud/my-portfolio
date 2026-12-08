import './global.css';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { Navbar } from '@/components/nav';
import Footer from '@/components/footer';
import { siteMetadata } from '@/app/metadata';
import { Metadata, Viewport } from 'next/types';
import { Providers } from '@/components/providers';

const cx = (...classes: string[]) => classes.filter(Boolean).join(' ');

export const metadata: Metadata = siteMetadata;

export const viewport: Viewport = {
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#171717' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cx(
        GeistSans.variable,
        GeistMono.variable,
        'bg-white dark:bg-neutral-900',
        'text-black dark:text-white',
        'transition-colors duration-150'
      )}
      suppressHydrationWarning
    >
      <head>
        <meta name="apple-mobile-web-app-title" content="denisgremaud" />
      </head>
      <body
        className="antialiased max-w-xl mx-4 lg:mx-auto"
        suppressHydrationWarning
      >
        <Providers>
          <main className="flex-auto min-w-0 flex flex-col px-4 md:px-0">
            <Navbar />
            {children}
            <Footer />
          </main>
        </Providers>
      </body>
    </html>
  );
}
