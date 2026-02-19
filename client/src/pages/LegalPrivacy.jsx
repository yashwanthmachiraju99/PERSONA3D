import SEOHead from '../components/seo/SEOHead';

function PrivacyPolicy() {
  return (
    <>
      <SEOHead
        title="Privacy Policy"
        description="Privacy Policy for Persona3D - How we collect, use, and protect your personal information."
        canonical="/privacy-policy"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-dark mb-8">Privacy Policy</h1>
        <div className="prose prose-gray max-w-none space-y-6 text-gray-600 leading-relaxed">
          <p><strong>Effective Date:</strong> January 1, 2025</p>
          <p>Persona3D ("we", "our", "us") operates the website persona3d.in. This page informs you of our policies regarding the collection, use, and disclosure of personal information when you use our service.</p>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Information We Collect</h2>
          <p>When you place an order, we collect the following information:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Full Name</li>
            <li>Mobile Number</li>
            <li>Email Address</li>
            <li>Delivery Address and Pincode</li>
            <li>Mobile Phone Brand and Model</li>
            <li>Personalization Details (name to print on case)</li>
          </ul>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">How We Use Your Information</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>To process and fulfill your order</li>
            <li>To send order confirmation and shipping updates via email and WhatsApp</li>
            <li>To contact you regarding your order if needed</li>
            <li>To improve our products and services</li>
          </ul>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Payment Security</h2>
          <p>All payments are processed through Razorpay, a PCI DSS compliant payment gateway. We do not store your credit card, debit card, or bank account details on our servers.</p>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Data Sharing</h2>
          <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only with:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Payment processors (Razorpay) for transaction processing</li>
            <li>Shipping partners for order delivery</li>
            <li>WhatsApp Business API for order notifications</li>
          </ul>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us at:</p>
          <p>WhatsApp: <a href="https://wa.me/919121604063" className="text-primary">+91 91216 04063</a><br />Location: HSR Layout, Bangalore, Karnataka, India</p>
        </div>
      </div>
    </>
  );
}

export default PrivacyPolicy;
