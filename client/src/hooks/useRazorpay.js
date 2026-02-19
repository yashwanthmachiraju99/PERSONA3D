import { useCallback } from 'react';
import api from '../utils/api';

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function useRazorpay() {
  const initiatePayment = useCallback(async (orderDetails, onSuccess, onFailure) => {
    try {
      // Load Razorpay script dynamically
      const loaded = await loadRazorpayScript();
      if (!loaded) {
        onFailure('Failed to load payment gateway. Please disable ad blocker and try again.');
        return;
      }

      // Create order on backend
      const { data } = await api.post('/orders/create', orderDetails);

      if (!data.success) {
        throw new Error('Failed to create order');
      }

      const options = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: 'Persona3D',
        description: 'Personalized 3D Printed Mobile Case',
        order_id: data.orderId,
        prefill: {
          name: orderDetails.name,
          email: orderDetails.email,
          contact: orderDetails.mobile,
        },
        theme: { color: '#6366f1' },
        handler: async function (response) {
          try {
            const verifyRes = await api.post('/payment/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              orderDetails,
            });

            if (verifyRes.data.success) {
              onSuccess({
                orderId: verifyRes.data.orderId,
                paymentId: verifyRes.data.paymentId,
                ...orderDetails,
              });
            } else {
              onFailure('Payment verification failed');
            }
          } catch {
            onFailure('Payment verification failed. Please contact support.');
          }
        },
        modal: {
          ondismiss: function () {
            onFailure('Payment cancelled');
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response) {
        onFailure(response.error.description || 'Payment failed');
      });
      rzp.open();
    } catch (error) {
      onFailure(error.response?.data?.message || error.message || 'Something went wrong');
    }
  }, []);

  return { initiatePayment };
}
