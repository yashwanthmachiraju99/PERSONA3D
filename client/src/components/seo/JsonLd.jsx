import { Helmet } from 'react-helmet-async';

function JsonLd({ data }) {
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  );
}

export function ProductJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Personalized 3D Printed Mobile Case',
    description: 'Custom 3D printed mobile case personalized with your name. Available for all major phone brands including Apple iPhone, Samsung Galaxy, OnePlus, Xiaomi, Redmi, Realme, Vivo, Oppo, Google Pixel, Nothing, Motorola, and Poco.',
    image: import.meta.env.VITE_PRODUCT_IMAGE_URL || '',
    brand: { '@type': 'Brand', name: 'Persona3D' },
    offers: {
      '@type': 'Offer',
      url: 'https://persona3d.in',
      priceCurrency: 'INR',
      price: '499',
      availability: 'https://schema.org/InStock',
      seller: { '@type': 'Organization', name: 'Persona3D' },
    },
  };

  return <JsonLd data={data} />;
}

export function LocalBusinessJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Persona3D',
    url: 'https://persona3d.in',
    telephone: '+919121604063',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'HSR Layout',
      addressRegion: 'Bangalore',
      addressCountry: 'IN',
    },
    description: 'Personalized 3D printed mobile cases and phone covers with your name.',
  };

  return <JsonLd data={data} />;
}

export function FAQJsonLd({ faqs }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return <JsonLd data={data} />;
}

export function BreadcrumbJsonLd({ items }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return <JsonLd data={data} />;
}

export default JsonLd;
