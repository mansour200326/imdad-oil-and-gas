import { Header } from '@/components/Header';
import { FlowLine } from '@/components/FlowLine';
import { Hero } from '@/components/sections/Hero';
import { Flow } from '@/components/sections/Flow';
import { Products } from '@/components/sections/Products';
import { Capabilities } from '@/components/sections/Capabilities';
import { Reach } from '@/components/sections/Reach';
import { About } from '@/components/sections/About';
import { QuoteCTA } from '@/components/sections/QuoteCTA';
import { Footer } from '@/components/sections/Footer';
import { brand, meta } from '@/content/site';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'IMDAD',
  alternateName: 'إمداد',
  description: meta.description,
  url: meta.url,
  email: brand.email,
  telephone: brand.phoneHref,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dubai',
    addressCountry: 'AE',
  },
  areaServed: 'Middle East',
  knowsAbout: ['Petroleum derivatives', 'Gasoil', 'Gasoline', 'Fuel oil', 'Base oils', 'Lubricants', 'Bitumen'],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="relative">
        <FlowLine />
        <div className="relative z-10">
          <Hero />
          <Flow />
          <Products />
          <Capabilities />
          <Reach />
          <About />
          <QuoteCTA />
        </div>
      </main>
      <Footer />
    </>
  );
}
