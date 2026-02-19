import SEOHead from '../components/seo/SEOHead';

function ShippingPolicy() {
  return (
    <>
      <SEOHead
        title="Shipping Policy"
        description="Shipping and Delivery Policy for Persona3D personalized mobile cases. Free shipping across India."
        canonical="/shipping-policy"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-dark mb-8">Shipping & Delivery Policy</h1>
        <div className="prose prose-gray max-w-none space-y-6 text-gray-600 leading-relaxed">
          <p><strong>Effective Date:</strong> January 1, 2025</p>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Shipping Coverage</h2>
          <p>We deliver personalized 3D printed mobile cases across India. Free shipping on all orders - no minimum order value required.</p>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Processing Time</h2>
          <p>Since each case is custom-made with your name, production takes 2-3 business days after order confirmation and successful payment.</p>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Delivery Time</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>Metro Cities</strong> (Bangalore, Mumbai, Delhi, Chennai, Hyderabad, Kolkata): 3-5 business days after production</li>
            <li><strong>Tier 2 Cities:</strong> 5-7 business days after production</li>
            <li><strong>Other Areas:</strong> 7-10 business days after production</li>
          </ul>
          <p>Total estimated delivery time: 5-12 business days from order placement.</p>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Order Tracking</h2>
          <p>Once your order is shipped, you will receive a tracking link via email and WhatsApp. You can also contact us on WhatsApp for order status updates.</p>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Shipping Partners</h2>
          <p>We use trusted delivery partners to ensure safe and timely delivery of your personalized case. All shipments are securely packaged to prevent damage during transit.</p>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Contact</h2>
          <p>For shipping queries, contact us on WhatsApp: <a href="https://wa.me/919121604063" className="text-primary">+91 91216 04063</a><br />Location: HSR Layout, Bangalore, Karnataka, India</p>
        </div>
      </div>
    </>
  );
}

export default ShippingPolicy;
