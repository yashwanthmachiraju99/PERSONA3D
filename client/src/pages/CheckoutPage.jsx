import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import SEOHead from '../components/seo/SEOHead';
import CheckoutForm from '../components/checkout/CheckoutForm';
import OrderSummary from '../components/checkout/OrderSummary';
import { useRazorpay } from '../hooks/useRazorpay';

function CheckoutPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { initiatePayment } = useRazorpay();

  // Pre-fill brand/model from URL params (from brand pages)
  const prefillBrand = searchParams.get('brand') || '';
  const prefillModel = searchParams.get('model') || '';

  async function handleSubmit(formData) {
    setLoading(true);
    try {
      await initiatePayment(
        formData,
        (successData) => {
          toast.success('Payment successful!');
          navigate('/payment-success', { state: successData });
        },
        (errorMsg) => {
          if (errorMsg !== 'Payment cancelled') {
            toast.error(errorMsg);
            navigate('/payment-failure', { state: { message: errorMsg } });
          }
          setLoading(false);
        }
      );
    } catch {
      toast.error('Something went wrong. Please try again.');
      setLoading(false);
    }
  }

  return (
    <>
      <SEOHead
        title="Checkout - Order Your Personalized Case"
        description="Complete your order for a personalized 3D printed mobile case. Just ₹499 with free shipping across India."
        canonical="/checkout"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <CheckoutForm onSubmit={handleSubmit} loading={loading} prefillBrand={prefillBrand} prefillModel={prefillModel} />
          </div>
          <div className="lg:col-span-1">
            <OrderSummary />
          </div>
        </div>
      </div>
    </>
  );
}

export default CheckoutPage;
