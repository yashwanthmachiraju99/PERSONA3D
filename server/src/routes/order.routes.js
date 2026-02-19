const express = require('express');
const router = express.Router();
const { createOrder } = require('../controllers/order.controller');
const validateCheckout = require('../middleware/validateCheckout');
const { orderLimiter } = require('../middleware/rateLimiter');

router.post('/create', orderLimiter, validateCheckout, createOrder);

module.exports = router;
