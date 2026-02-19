import { Link, useLocation } from 'react-router-dom';
import { FaTimesCircle, FaWhatsapp } from 'react-icons/fa';
import SEOHead from '../components/seo/SEOHead';

function PaymentFailurePage() {
  const location = useLocation();
  const errorMessage = location.state?.message || 'Something went wrong with your payment.';
  const whatsappLink = import.meta.env.VITE_WHATSAPP_LINK || 'https://wa.me/919121604063';

  return (
    <>
      <SEOHead
        title="Payment Failed"
        description="Your payment could not be processed. Please try again."
        canonical="/payment-failure"
      />

      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <FaTimesCircle className="text-red-500 text-6xl mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-dark mb-3">Payment Failed</h1>
        <p className="text-gray-500 text-lg mb-8">{errorMessage}</p>

        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-8 text-sm text-red-600">
          Don't worry! No amount has been deducted. If any amount was debited, it will be refunded within 5-7 business days.
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/checkout"
            className="bg-primary hover:bg-primary-dark text-white font-medium px-6 py-3 rounded-xl transition-colors"
          >
            Try Again
          </Link>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-medium px-6 py-3 rounded-xl transition-colors"
          >
            <FaWhatsapp />
            Need Help?
          </a>
        </div>
      </div>
    </>
  );
}

export default PaymentFailurePage;
