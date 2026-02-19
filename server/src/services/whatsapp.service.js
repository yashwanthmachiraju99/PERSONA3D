const axios = require('axios');
const config = require('../config/env');

async function sendReceipt(orderDetails) {
  try {
    if (!config.whatsapp.phoneNumberId || !config.whatsapp.accessToken) {
      console.log('WhatsApp API not configured. Skipping WhatsApp notification.');
      return;
    }

    const url = `https://graph.facebook.com/${config.whatsapp.apiVersion}/${config.whatsapp.phoneNumberId}/messages`;

    await axios.post(
      url,
      {
        messaging_product: 'whatsapp',
        to: `91${orderDetails.mobile}`,
        type: 'template',
        template: {
          name: config.whatsapp.templateName,
          language: { code: config.whatsapp.templateLanguage },
          components: [
            {
              type: 'body',
              parameters: [
                { type: 'text', text: orderDetails.name },
                { type: 'text', text: orderDetails.orderId.slice(-8) },
                { type: 'text', text: `${orderDetails.brand} ${orderDetails.model}` },
                { type: 'text', text: `₹${orderDetails.amount}` },
              ],
            },
          ],
        },
      },
      {
        headers: {
          Authorization: `Bearer ${config.whatsapp.accessToken}`,
          'Content-Type': 'application/json',
        },
      }
    );

    console.log(`WhatsApp receipt sent to ${orderDetails.mobile}`);
  } catch (error) {
    console.error('Failed to send WhatsApp message:', error.response?.data || error.message);
  }
}

module.exports = { sendReceipt };
