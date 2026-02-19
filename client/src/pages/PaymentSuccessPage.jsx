import { Link, useLocation, Navigate } from 'react-router-dom';
import { FaCheckCircle, FaWhatsapp } from 'react-icons/fa';
import SEOHead from '../components/seo/SEOHead';

function PaymentSuccessPage() {
  const location = useLocation();
  const order = location.state;

  if (!order) return <Navigate to="/" replace />;

  const whatsappLink = import.meta.env.VITE_WHATSAPP_LINK || 'https://wa.me/919121604063';

  return (
    <>
      <SEOHead
        title="Order Confirmed"
        description="Your order has been placed successfully."
        canonical="/payment-success"
      />

      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <FaCheckCircle className="text-green-500 text-6xl mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-dark mb-3">Order Confirmed!</h1>
        <p className="text-gray-500 text-lg mb-8">
          Thank you for your order. Your personalized case is being prepared.
        </p>

        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 text-left mb-8">
          <h2 className="font-bold text-dark mb-4 text-lg">Order Details</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Order ID</span>
              <span className="font-medium text-dark">{order.orderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Payment ID</span>
              <span className="font-medium text-dark">{order.paymentId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Product</span>
              <span className="font-medium text-dark">Personalized 3D Printed Case</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Phone</span>
              <span className="font-medium text-dark">{order.brand} {order.model}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Name on Case</span>
              <span className="font-medium text-primary">{order.personalization}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Amount Paid</span>
              <span className="font-bold text-green-600">₹499</span>
            </div>
          </div>
        </div>

        <p className="text-gray-500 text-sm mb-6">
          A confirmation email has been sent to <strong>{order.email}</strong>. You'll also receive a WhatsApp receipt shortly.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="bg-primary hover:bg-primary-dark text-white font-medium px-6 py-3 rounded-xl transition-colors"
          >
            Back to Home
          </Link>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-medium px-6 py-3 rounded-xl transition-colors"
          >
            <FaWhatsapp />
            Track via WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}

export default PaymentSuccessPage;
