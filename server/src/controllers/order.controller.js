const razorpay = require('../config/razorpay');
const config = require('../config/env');

async function createOrder(req, res, next) {
  try {
    const { name, mobile, email, address, pincode, brand, model, personalization } = req.body;

    const options = {
      amount: config.product.pricePaise,
      currency: 'INR',
      receipt: `order_${Date.now()}`,
      notes: {
        name,
        mobile,
        email,
        address,
        pincode,
        brand,
        model,
        personalization,
      },
    };

    const order = await razorpay.orders.create(options);

    res.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: config.razorpay.keyId,
    });
  } catch (error) {
    console.error('Error creating Razorpay order:', error);
    next(error);
  }
}

module.exports = { createOrder };
