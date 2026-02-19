const crypto = require('crypto');
const config = require('../config/env');
const emailService = require('../services/email.service');
const whatsappService = require('../services/whatsapp.service');

async function verifyPayment(req, res, next) {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      orderDetails,
    } = req.body;

    // Verify signature
    const generatedSignature = crypto
      .createHmac('sha256', config.razorpay.keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (generatedSignature !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: 'Payment verification failed. Invalid signature.',
      });
    }

    // Payment verified - send notifications
    const fullOrderDetails = {
      ...orderDetails,
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      amount: config.product.price,
      productName: config.product.name,
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    };

    // Fire notifications in parallel (don't fail if any one fails)
    await Promise.allSettled([
      emailService.sendCustomerReceipt(fullOrderDetails),
      emailService.sendAdminNotification(fullOrderDetails),
      whatsappService.sendReceipt(fullOrderDetails),
    ]);

    res.json({
      success: true,
      message: 'Payment verified successfully',
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
    });
  } catch (error) {
    console.error('Error verifying payment:', error);
    next(error);
  }
}

module.exports = { verifyPayment };
