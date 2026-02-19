const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const requiredVars = [
  'RAZORPAY_KEY_ID',
  'RAZORPAY_KEY_SECRET',
  'SMTP_HOST',
  'SMTP_USER',
  'SMTP_PASS',
  'SENDER_EMAIL',
  'ADMIN_EMAIL',
];

const missing = requiredVars.filter((v) => !process.env[v]);
if (missing.length > 0 && process.env.NODE_ENV === 'production') {
  console.error(`Missing required env vars: ${missing.join(', ')}`);
  process.exit(1);
}

module.exports = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  razorpay: {
    keyId: process.env.RAZORPAY_KEY_ID,
    keySecret: process.env.RAZORPAY_KEY_SECRET,
  },
  product: {
    name: process.env.PRODUCT_NAME || 'Personalized 3D Printed Mobile Case',
    price: parseInt(process.env.PRODUCT_PRICE) || 499,
    pricePaise: parseInt(process.env.PRODUCT_PRICE_PAISE) || 49900,
    imageUrl: process.env.PRODUCT_IMAGE_URL,
  },
  smtp: {
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  sender: {
    email: process.env.SENDER_EMAIL,
    name: process.env.SENDER_NAME || 'Persona3D',
  },
  admin: {
    email: process.env.ADMIN_EMAIL,
    name: process.env.ADMIN_NAME || 'Persona3D Admin',
  },
  whatsapp: {
    phoneNumberId: process.env.WA_PHONE_NUMBER_ID,
    accessToken: process.env.WA_ACCESS_TOKEN,
    templateName: process.env.WA_TEMPLATE_NAME || 'order_confirmation',
    templateLanguage: process.env.WA_TEMPLATE_LANGUAGE || 'en',
    apiVersion: process.env.WA_API_VERSION || 'v21.0',
  },
  business: {
    name: process.env.BUSINESS_NAME || 'Persona3D',
    address: process.env.BUSINESS_ADDRESS || 'HSR Layout, Bangalore, Karnataka, India',
    phone: process.env.BUSINESS_PHONE || '+919121604063',
    website: process.env.BUSINESS_WEBSITE || 'https://persona3d.in',
  },
};
