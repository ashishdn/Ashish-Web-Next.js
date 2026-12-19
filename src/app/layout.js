import './globals.css';
import { Geist, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { siteConfig } from '@/data/site';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SmoothScroll from '@/components/layout/SmoothScroll';
import WhatsAppButton from '@/components/layout/WhatsAppButton';

const displayFont = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const sansFont = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const monoFont = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  authors: [{ name: siteConfig.author, url: siteConfig.url }],
  creator: siteConfig.author,
  publisher: siteConfig.author,
  keywords: [
    'WordPress Developer',
    'Elementor Pro Developer',
    'WooCommerce Developer',
    'Custom WordPress Development',
    'WordPress AI Integration',
    'AI Chatbot Integration',
    'AI Workflow Automation',
    'React Next.js Developer',
    'Next.js Developer',
    'React Web Solutions',
    'Figma to WordPress',
    'Speed Optimization',
    'Core Web Vitals',
    'Ashish Kumar Deb Nath',
    'Dhaka Web Developer',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.brand,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.brand} — ${siteConfig.title}`,
    description: siteConfig.description,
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

export const viewport = {
  themeColor: '#080c18',
  width: 'device-width',
  initialScale: 1,
};

// Hero entrance waits (max 0.8s) for the hero fonts, so text never swaps typeface and reflows mid-animation.
// Runs before the body paints; stylesheets have loaded by then, so the @font-face rules are known.
const fontsReadyScript = `(function(){var d=document.documentElement,f=document.fonts;function r(){d.classList.add('fonts-ready')}
if(!f||!f.load){r();return}setTimeout(r,800);
Promise.all([f.load('700 1em ${displayFont.style.fontFamily.replace(/'/g, "\\'")}'),f.load('400 1em ${sansFont.style.fontFamily.replace(/'/g, "\\'")}')]).then(r,r)})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans antialiased selection:bg-[rgba(113,91,255,0.38)] selection:text-white">
        <script dangerouslySetInnerHTML={{ __html: fontsReadyScript }} />
        <noscript>
          <style>{'.hero-in{animation:none!important}.svc-stack>.svc-card{opacity:1!important}'}</style>
        </noscript>
        <SmoothScroll />
        <Header />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
