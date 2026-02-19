const { body, validationResult } = require('express-validator');

const validateCheckout = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('mobile')
    .trim()
    .notEmpty()
    .withMessage('Mobile number is required')
    .matches(/^[6-9]\d{9}$/)
    .withMessage('Enter a valid 10-digit Indian mobile number'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Enter a valid email address'),
  body('address').trim().notEmpty().withMessage('Full address is required'),
  body('pincode')
    .trim()
    .notEmpty()
    .withMessage('Pincode is required')
    .matches(/^\d{6}$/)
    .withMessage('Enter a valid 6-digit pincode'),
  body('brand').trim().notEmpty().withMessage('Mobile company is required'),
  body('model').trim().notEmpty().withMessage('Mobile model is required'),
  body('personalization').trim().notEmpty().withMessage('Personalization name is required'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
      });
    }
    next();
  },
];

module.exports = validateCheckout;
