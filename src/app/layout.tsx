import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-poppins',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'The Detailing Studio — Car & Bike Detailing, Ceramic Coating & PPF | Pune',
    template: '%s | The Detailing Studio Pune',
  },
  description:
    'Pune’s trusted car & bike detailing studio at Aarohi Washing Centre, Country Club Road. 9H Ceramic Coating, Self-Healing PPF, Interior Deep Cleaning, Rubbing & Foam Wash.',
  keywords: [
    'car detailing Pune',
    'ceramic coating Pune',
    'PPF Pune',
    'bike detailing Pune',
    'The Detailing Studio Pune',
    'Aarohi Washing Centre',
    'interior car cleaning Pune',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'The Detailing Studio',
    title: 'The Detailing Studio — Car & Bike Detailing, Ceramic Coating & PPF | Pune',
    description:
      'Premium 9H Ceramic Coating, PPF, Interior Deep Cleaning & Foam Wash in Pune. Transparent pricing & studio-grade finish.',
    images: [{ url: '/carousel/shop-1.png', width: 1200, height: 630, alt: 'The Detailing Studio Pune' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Detailing Studio — Car & Bike Detailing | Pune',
    description: '9H Ceramic Coating, PPF, Interior Deep Cleaning & Foam Wash in Pune.',
    images: ['/carousel/shop-1.png'],
  },
};

const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: 'The Detailing Studio',
  alternateName: 'Aarohi Washing Centre',
  url: siteUrl,
  telephone: '+918983825445',
  image: `${siteUrl}/carousel/shop-1.png`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Aarohi Washing Centre, Country Club Road, Near More Mall Supermarket',
    addressLocality: 'Pune',
    addressRegion: 'MH',
    postalCode: '411060',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.instagram.com/the_detailing_studio_/',
    'https://www.facebook.com/profile.php?id=61567152254009',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();

  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} dark`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('tds_theme');if(t==='light'||t==='dark'){document.documentElement.classList.remove('dark','light');document.documentElement.classList.add(t);}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text)] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />

        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        )}

        {metaPixelId && (
          <Script id="meta-pixel-init" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js'); fbq('init', '${metaPixelId}'); fbq('track', 'PageView');`}
          </Script>
        )}

        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
