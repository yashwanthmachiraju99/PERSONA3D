import { useParams, Link, Navigate } from 'react-router-dom';
import SEOHead from '../components/seo/SEOHead';
import { BreadcrumbJsonLd } from '../components/seo/JsonLd';
import { getBrandBySlug, BRAND_LIST } from '../data/mobileModels';

function BrandPage() {
  const { brand: brandSlug } = useParams();
  const brand = getBrandBySlug(brandSlug);

  if (!brand) return <Navigate to="/" replace />;

  const topModels = brand.models.slice(0, 5).join(', ');

  return (
    <>
      <SEOHead
        title={`Personalized ${brand.name} Mobile Cases | 3D Printed Phone Covers | ₹499`}
        description={`Custom 3D printed mobile cases for ${brand.name}. Available for ${topModels} and more. Personalized with your name. Just ₹499 with free delivery. Order now at Persona3d.in.`}
        canonical={`/cases/${brand.slug}`}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: 'https://persona3d.in/' },
          { name: `${brand.name} Cases`, url: `https://persona3d.in/cases/${brand.slug}` },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-dark font-medium">{brand.name} Cases</span>
        </nav>

        {/* Hero */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-2xl p-8 lg:p-12 text-white mb-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
            Personalized {brand.name} Mobile Cases
          </h1>
          <p className="text-lg text-indigo-100 mb-6 max-w-2xl">
            Get a custom 3D printed case for your {brand.name} phone with your name beautifully printed. Premium quality, perfect fit, just ₹499.
          </p>
          <Link
            to="/checkout"
            className="inline-block bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-8 py-3 rounded-xl transition-all hover:scale-105"
          >
            Order Now - ₹499
          </Link>
        </div>

        {/* SEO Content */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-dark mb-4">
            Available {brand.name} Models ({brand.models.length} models)
          </h2>
          <p className="text-gray-500 mb-6">
            Choose your {brand.name} model below and order a personalized 3D printed case. Each case is precision-crafted to fit your exact phone model perfectly.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {brand.models.map((model) => (
              <div
                key={model}
                className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-primary/30 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-dark group-hover:text-primary transition-colors">
                      {model}
                    </h3>
                    <p className="text-sm text-gray-400 mt-1">Personalized Case - ₹499</p>
                  </div>
                  <Link
                    to={`/checkout?brand=${encodeURIComponent(brand.name)}&model=${encodeURIComponent(model)}`}
                    className="text-sm bg-primary/10 text-primary font-medium px-4 py-2 rounded-lg hover:bg-primary hover:text-white transition-colors"
                  >
                    Buy
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SEO Text */}
        <section className="bg-gray-50 rounded-2xl p-6 lg:p-8 mb-10">
          <h2 className="text-xl font-bold text-dark mb-3">
            Why Choose Persona3D for Your {brand.name} Case?
          </h2>
          <div className="text-gray-500 space-y-3 leading-relaxed">
            <p>
              At Persona3D, we specialize in creating premium personalized mobile cases using advanced 3D printing technology. Our {brand.name} cases are designed to fit your phone perfectly, with precise cutouts for all ports, buttons, and cameras.
            </p>
            <p>
              Your name is 3D printed directly into the case material, ensuring it won't fade, peel, or wear off. Each case is made to order at our facility in HSR Layout, Bangalore, and shipped free across India.
            </p>
            <p>
              Whether you have the latest {brand.models[0]} or the popular {brand.models[Math.min(4, brand.models.length - 1)]}, we've got you covered. Just ₹499 for a case that's uniquely yours.
            </p>
          </div>
        </section>

        {/* Other Brands */}
        <section>
          <h2 className="text-xl font-bold text-dark mb-4">Cases for Other Brands</h2>
          <div className="flex flex-wrap gap-3">
            {BRAND_LIST.filter((b) => b.slug !== brand.slug).map((b) => (
              <Link
                key={b.slug}
                to={`/cases/${b.slug}`}
                className="text-sm bg-white border border-gray-200 hover:border-primary/30 text-gray-600 hover:text-primary px-4 py-2 rounded-lg transition-colors"
              >
                {b.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export default BrandPage;
