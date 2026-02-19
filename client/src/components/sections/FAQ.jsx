import { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import { FAQJsonLd } from '../seo/JsonLd';

const faqs = [
  {
    question: 'Which mobile models do you support?',
    answer: 'We support 200+ models across all major brands including Apple iPhone (iPhone 16, 15, 14, 13, 12, 11, SE series), Samsung Galaxy (S25, S24, S23, A series, M series, Z Fold/Flip), OnePlus, Xiaomi, Redmi, Realme, Vivo, Oppo, Google Pixel, Nothing, Motorola, Poco, iQOO, and Tecno. If your model is not listed, contact us on WhatsApp and we\'ll try our best to make it for you.',
  },
  {
    question: 'What is a 3D printed mobile case?',
    answer: 'A 3D printed mobile case is manufactured using advanced 3D printing technology, which allows for precise, custom designs. Your name is printed directly into the case with premium quality finish, not just stuck on as a sticker. This ensures durability and a premium look.',
  },
  {
    question: 'How long does delivery take?',
    answer: 'Since each case is custom-made with your name, it takes 2-3 business days for production. Delivery across India typically takes 3-5 business days after production. Total estimated time: 5-7 business days.',
  },
  {
    question: 'What is the price of a personalized case?',
    answer: 'Our personalized 3D printed mobile cases are priced at just ₹499 with free shipping across India. No hidden charges.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major payment methods through Razorpay including UPI, Credit/Debit Cards, Net Banking, and popular wallets like Paytm and PhonePe.',
  },
  {
    question: 'Can I cancel or modify my order?',
    answer: 'Since each case is custom-made, we begin production immediately after order confirmation. Please contact us on WhatsApp within 2 hours of placing your order if you need any modifications.',
  },
  {
    question: 'Do you offer Cash on Delivery (COD)?',
    answer: 'Currently, we only accept online payments through Razorpay. This helps us keep prices low and start production immediately.',
  },
  {
    question: 'Where are you located?',
    answer: 'We are based in HSR Layout, Bangalore, Karnataka, India. All cases are manufactured in-house at our Bangalore facility.',
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-16 lg:py-20 bg-gray-50" id="faq">
      <FAQJsonLd faqs={faqs} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-500 text-lg">Everything you need to know about our personalized cases</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <h3 className="font-semibold text-dark pr-4">{faq.question}</h3>
                <FaChevronDown
                  className={`text-gray-400 flex-shrink-0 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                />
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5 pt-0">
                  <p className="text-gray-500 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
