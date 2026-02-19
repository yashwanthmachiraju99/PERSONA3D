import { Helmet } from 'react-helmet-async';

function SEOHead({ title, description, canonical, type = 'website' }) {
  const siteName = import.meta.env.VITE_SITE_NAME || 'Persona3D';
  const siteUrl = import.meta.env.VITE_SITE_URL || 'https://persona3d.in';
  const imageUrl = import.meta.env.VITE_PRODUCT_IMAGE_URL || '';

  const fullTitle = title ? `${title} | ${siteName}` : `Personalized 3D Printed Mobile Cases | Custom Phone Covers | ₹499 | ${siteName}`;
  const fullCanonical = canonical ? `${siteUrl}${canonical}` : siteUrl;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={fullCanonical} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullCanonical} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteName} />
      {imageUrl && <meta property="og:image" content={imageUrl} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {imageUrl && <meta name="twitter:image" content={imageUrl} />}
    </Helmet>
  );
}

export default SEOHead;
