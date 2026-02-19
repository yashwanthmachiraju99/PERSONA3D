import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { BRAND_LIST, TOTAL_MODELS } from '../../data/mobileModels';

function CompatibleModels() {
  const [expandedBrand, setExpandedBrand] = useState(null);

  return (
    <section className="py-16 lg:py-20 bg-gray-50" id="compatible-models">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-4">
            Compatible with {TOTAL_MODELS}+ Phone Models
          </h2>
          <p className="text-gray-500 text-lg max-w-3xl mx-auto">
            We support all major mobile brands including Apple iPhone, Samsung Galaxy, OnePlus, Xiaomi, Redmi, Realme, Vivo, Oppo, Google Pixel, Nothing, Motorola, Poco, iQOO, and Tecno.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BRAND_LIST.map((brand) => (
            <div key={brand.slug} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              <button
                onClick={() => setExpandedBrand(expandedBrand === brand.slug ? null : brand.slug)}
                className="w-full flex items-center justify-between p-4 text-left"
              >
                <div>
                  <h3 className="font-bold text-dark text-lg">{brand.name}</h3>
                  <p className="text-gray-400 text-sm">{brand.models.length} models</p>
                </div>
                {expandedBrand === brand.slug ? (
                  <FaChevronUp className="text-gray-400" />
                ) : (
                  <FaChevronDown className="text-gray-400" />
                )}
              </button>

              {expandedBrand === brand.slug && (
                <div className="px-4 pb-4 border-t border-gray-100">
                  <div className="flex flex-wrap gap-2 mt-3">
                    {brand.models.map((model) => (
                      <span
                        key={model}
                        className="text-xs bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full"
                      >
                        {model}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/cases/${brand.slug}`}
                    className="inline-block mt-4 text-primary hover:text-primary-dark text-sm font-medium"
                  >
                    View all {brand.name} cases →
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CompatibleModels;
