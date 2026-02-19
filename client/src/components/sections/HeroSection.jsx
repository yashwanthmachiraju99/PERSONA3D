import { Link } from 'react-router-dom';
import { FaShieldAlt, FaTruck, FaPaintBrush } from 'react-icons/fa';

function HeroSection() {
  const productImage = import.meta.env.VITE_PRODUCT_IMAGE_URL;

  return (
    <section className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              Made in Bangalore
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Your Name,<br />
              <span className="text-yellow-300">Your Case.</span>
            </h1>
            <p className="text-lg sm:text-xl text-indigo-100 mb-8 leading-relaxed">
              Premium 3D printed mobile cases personalized with your name. Precision-crafted for a perfect fit on every phone model.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Link
                to="/checkout"
                className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold text-lg px-8 py-4 rounded-xl transition-all hover:scale-105 shadow-lg"
              >
                Order Now - Just ₹499
              </Link>
              <p className="text-indigo-200 text-sm">Free shipping across India</p>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6 text-sm text-indigo-100">
              <div className="flex items-center gap-2">
                <FaPaintBrush className="text-yellow-300" />
                <span>Custom 3D Printed</span>
              </div>
              <div className="flex items-center gap-2">
                <FaShieldAlt className="text-yellow-300" />
                <span>Premium Quality</span>
              </div>
              <div className="flex items-center gap-2">
                <FaTruck className="text-yellow-300" />
                <span>Pan India Delivery</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-72 h-96 sm:w-80 sm:h-[28rem] bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center border border-white/20">
                {productImage ? (
                  <img
                    src={productImage}
                    alt="Personalized 3D Printed Mobile Case by Persona3D"
                    className="w-full h-full object-cover rounded-3xl"
                    loading="eager"
                  />
                ) : (
                  <div className="text-center p-8">
                    <div className="text-6xl mb-4">📱</div>
                    <p className="text-white/80 text-lg font-medium">Your Personalized Case</p>
                    <p className="text-yellow-300 text-2xl font-bold mt-2">₹499</p>
                  </div>
                )}
              </div>
              {/* Price Badge */}
              <div className="absolute -bottom-4 -right-4 bg-yellow-400 text-gray-900 font-bold text-xl px-6 py-3 rounded-2xl shadow-lg">
                Just ₹499
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
