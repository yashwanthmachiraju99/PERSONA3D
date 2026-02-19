import SEOHead from '../components/seo/SEOHead';
import { ProductJsonLd, LocalBusinessJsonLd } from '../components/seo/JsonLd';
import HeroSection from '../components/sections/HeroSection';
import HowItWorks from '../components/sections/HowItWorks';
import CompatibleModels from '../components/sections/CompatibleModels';
import Testimonials from '../components/sections/Testimonials';
import FAQ from '../components/sections/FAQ';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <>
      <SEOHead
        description="Order custom 3D printed mobile cases with your name. Available for iPhone, Samsung Galaxy, OnePlus, Xiaomi, Redmi, Realme, Vivo, Oppo, Google Pixel, Nothing, Motorola, Poco & more. Just ₹499 with free shipping. Persona3d.in - HSR Layout, Bangalore."
        canonical="/"
      />
      <ProductJsonLd />
      <LocalBusinessJsonLd />

      <HeroSection />
      <HowItWorks />
      <CompatibleModels />
      <Testimonials />

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Get Your Personalized Case?</h2>
          <p className="text-lg text-indigo-100 mb-8">
            Stand out with a mobile case that's uniquely yours. Just ₹499 with free delivery.
          </p>
          <Link
            to="/checkout"
            className="inline-block bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold text-lg px-10 py-4 rounded-xl transition-all hover:scale-105 shadow-lg"
          >
            Order Now - ₹499
          </Link>
        </div>
      </section>

      <FAQ />
    </>
  );
}

export default HomePage;
