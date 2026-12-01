import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/gilda-display/400.css';
import '@fontsource-variable/sora/index.css';
import '@fontsource-variable/geist-mono/index.css';
import { ThemeProvider } from 'jamstacks';
import { ThemeScript } from 'jamstacks/server';
import { SiteFooter } from '../components/site-footer';
import { SiteHeader } from '../components/site-header';
import { business } from '../content/business';
import { site } from '../lib/site';
import './tailwind.input.css';

const ogImage = site.url ? `${site.url}/og.png` : undefined;
const metaDescription = site.description || business.introduction;

export const metadata: Metadata = {
  title: { default: site.name, template: `%s — ${site.name}` },
  description: metaDescription,
  ...(site.url ? { metadataBase: new URL(`${site.url}/`) } : {}),
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: site.name,
    description: metaDescription,
    images: ogImage ? [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: 'Illustrated porcelain shelf with skin-care vessels',
      },
    ] : undefined,
  },
  twitter: {
    card: ogImage ? 'summary_large_image' : 'summary',
    title: site.name,
    description: metaDescription,
    images: ogImage ? [ogImage] : undefined,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <ThemeProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <SiteHeader name={site.name} />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
