import { Poppins, Playfair_Display } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SmoothScrolling from '@/components/SmoothScrolling';

// Poppins for body text
const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

// Playfair Display for headings
const playfair = Playfair_Display({ 
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://greenscapespro.com'),
  title: {
    default: 'GreenScapes Pro | Professional Landscaping Services',
    template: '%s | GreenScapes Pro',
  },
  description: 'Transform your outdoor spaces with GreenScapes Pro. Licensed, eco-friendly landscaping services with 15+ years of experience. Landscape design, hardscaping, maintenance, and more.',
  keywords: ['landscaping', 'landscape design', 'hardscaping', 'garden maintenance', 'irrigation', 'outdoor lighting', 'patio installation', 'eco-friendly landscaping'],
  authors: [{ name: 'GreenScapes Pro' }],
  creator: 'GreenScapes Pro',
  publisher: 'GreenScapes Pro',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://greenscapespro.com',
    siteName: 'GreenScapes Pro',
    title: 'GreenScapes Pro | Professional Landscaping Services',
    description: 'Transform your outdoor spaces with professional landscaping services. 15+ years of experience, licensed, and eco-friendly.',
    images: [
      {
        url: '/images/hero.jpg',
        width: 1200,
        height: 630,
        alt: 'GreenScapes Pro Landscaping',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GreenScapes Pro | Professional Landscaping Services',
    description: 'Transform your outdoor spaces with professional landscaping services.',
    images: ['/images/hero.jpg'],
    creator: '@greenscapespro',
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
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              '@id': 'https://greenscapespro.com',
              name: 'GreenScapes Pro',
              image: 'https://greenscapespro.com/images/hero.jpg',
              description: 'Professional landscaping services including design, hardscaping, maintenance, and irrigation.',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '123 Garden Lane',
                addressLocality: 'Portland',
                addressRegion: 'OR',
                postalCode: '97201',
                addressCountry: 'US',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 45.5152,
                longitude: -122.6784,
              },
              url: 'https://greenscapespro.com',
              telephone: '+1-503-555-0123',
              priceRange: '$$-$$$',
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                  opens: '08:00',
                  closes: '18:00',
                },
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: 'Saturday',
                  opens: '09:00',
                  closes: '15:00',
                },
              ],
              sameAs: [
                'https://facebook.com/greenscapespro',
                'https://instagram.com/greenscapespro',
                'https://twitter.com/greenscapespro',
                'https://linkedin.com/company/greenscapespro',
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <SmoothScrolling>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </SmoothScrolling>
      </body>
    </html>
  );
}
