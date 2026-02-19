import { FaStar } from 'react-icons/fa';

const testimonials = [
  {
    name: 'Priya S.',
    model: 'iPhone 15 Pro',
    text: 'The quality of the 3D print is amazing! My name looks so elegant on the case. Got so many compliments at work.',
    rating: 5,
  },
  {
    name: 'Rahul M.',
    model: 'Samsung Galaxy S24',
    text: 'Perfect fit for my phone. The personalization is clean and the case feels premium. Worth every rupee!',
    rating: 5,
  },
  {
    name: 'Sneha K.',
    model: 'OnePlus 12',
    text: 'Ordered one for myself and two more as gifts. Fast delivery to Bangalore. Everyone loved their personalized cases!',
    rating: 5,
  },
];

function Testimonials() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-4">What Our Customers Say</h2>
          <p className="text-gray-500 text-lg">Loved by customers across India</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }, (_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">"{t.text}"</p>
              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-dark">{t.name}</p>
                <p className="text-sm text-gray-400">{t.model}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
