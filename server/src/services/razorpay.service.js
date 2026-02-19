const razorpay = require('../config/razorpay');

async function fetchPaymentDetails(paymentId) {
  return razorpay.payments.fetch(paymentId);
}

module.exports = { fetchPaymentDetails };
