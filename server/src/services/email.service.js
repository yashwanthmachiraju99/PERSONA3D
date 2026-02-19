const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');
const config = require('../config/env');

const transporter = nodemailer.createTransport({
  host: config.smtp.host,
  port: config.smtp.port,
  secure: config.smtp.secure,
  auth: {
    user: config.smtp.user,
    pass: config.smtp.pass,
  },
});

function loadTemplate(templateName, data) {
  const templatePath = path.join(__dirname, '../templates', templateName);
  let html = fs.readFileSync(templatePath, 'utf-8');

  Object.entries(data).forEach(([key, value]) => {
    html = html.replace(new RegExp(`{{${key}}}`, 'g'), value || '');
  });

  return html;
}

async function sendCustomerReceipt(orderDetails) {
  try {
    const html = loadTemplate('customerReceipt.html', {
      customerName: orderDetails.name,
      orderId: orderDetails.orderId,
      paymentId: orderDetails.paymentId,
      productName: orderDetails.productName,
      brand: orderDetails.brand,
      model: orderDetails.model,
      personalization: orderDetails.personalization,
      amount: `₹${orderDetails.amount}`,
      address: orderDetails.address,
      pincode: orderDetails.pincode,
      mobile: orderDetails.mobile,
      timestamp: orderDetails.timestamp,
      businessName: config.business.name,
      businessPhone: config.business.phone,
      businessWebsite: config.business.website,
      whatsappLink: `https://wa.me/${config.business.phone.replace('+', '')}`,
    });

    await transporter.sendMail({
      from: `"${config.sender.name}" <${config.sender.email}>`,
      to: orderDetails.email,
      subject: `Order Confirmed! Your Personalized Case - ${config.business.name} (#${orderDetails.orderId.slice(-8)})`,
      html,
    });

    console.log(`Customer receipt sent to ${orderDetails.email}`);
  } catch (error) {
    console.error('Failed to send customer email:', error.message);
  }
}

async function sendAdminNotification(orderDetails) {
  try {
    const html = loadTemplate('adminNotification.html', {
      customerName: orderDetails.name,
      customerEmail: orderDetails.email,
      customerMobile: orderDetails.mobile,
      orderId: orderDetails.orderId,
      paymentId: orderDetails.paymentId,
      brand: orderDetails.brand,
      model: orderDetails.model,
      personalization: orderDetails.personalization,
      amount: `₹${orderDetails.amount}`,
      address: orderDetails.address,
      pincode: orderDetails.pincode,
      timestamp: orderDetails.timestamp,
    });

    await transporter.sendMail({
      from: `"${config.sender.name} Orders" <${config.sender.email}>`,
      to: config.admin.email,
      subject: `New Order! #${orderDetails.orderId.slice(-8)} - ${orderDetails.brand} ${orderDetails.model}`,
      html,
    });

    console.log(`Admin notification sent to ${config.admin.email}`);
  } catch (error) {
    console.error('Failed to send admin email:', error.message);
  }
}

module.exports = { sendCustomerReceipt, sendAdminNotification };
