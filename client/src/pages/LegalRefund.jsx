import SEOHead from '../components/seo/SEOHead';

function RefundPolicy() {
  return (
    <>
      <SEOHead
        title="Refund Policy"
        description="Refund and Return Policy for Persona3D personalized mobile cases."
        canonical="/refund-policy"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-dark mb-8">Refund & Return Policy</h1>
        <div className="prose prose-gray max-w-none space-y-6 text-gray-600 leading-relaxed">
          <p><strong>Effective Date:</strong> January 1, 2025</p>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Custom-Made Products</h2>
          <p>Since each personalized mobile case is custom-made with your name and phone model, we have a limited return policy. Please ensure all details (name, phone brand, and model) are correct before placing your order.</p>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Eligible for Refund/Replacement</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Product received with manufacturing defects</li>
            <li>Wrong phone model case delivered</li>
            <li>Incorrect name printed on the case</li>
            <li>Product damaged during shipping</li>
          </ul>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">How to Request a Refund</h2>
          <ol className="list-decimal pl-6 space-y-1">
            <li>Contact us on WhatsApp within 48 hours of receiving the product</li>
            <li>Share photos of the issue</li>
            <li>Our team will review and respond within 24 hours</li>
            <li>If approved, we will either send a replacement or process a full refund</li>
          </ol>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Refund Timeline</h2>
          <p>Approved refunds will be processed within 5-7 business days to the original payment method.</p>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Not Eligible for Refund</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Change of mind after order is placed</li>
            <li>Incorrect details provided by the customer</li>
            <li>Normal wear and tear</li>
          </ul>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Contact</h2>
          <p>For refund requests, contact us on WhatsApp: <a href="https://wa.me/919121604063" className="text-primary">+91 91216 04063</a></p>
        </div>
      </div>
    </>
  );
}

export default RefundPolicy;
