import SEOHead from '../components/seo/SEOHead';

function TermsConditions() {
  return (
    <>
      <SEOHead
        title="Terms & Conditions"
        description="Terms and Conditions for using Persona3D services and purchasing personalized mobile cases."
        canonical="/terms-and-conditions"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-dark mb-8">Terms & Conditions</h1>
        <div className="prose prose-gray max-w-none space-y-6 text-gray-600 leading-relaxed">
          <p><strong>Effective Date:</strong> January 1, 2025</p>
          <p>By accessing and placing an order on persona3d.in, you agree to the following terms and conditions.</p>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Products</h2>
          <p>We sell personalized 3D printed mobile cases. Each case is custom-made with the name you provide at the time of order. The product images on the website are for representation purposes; actual product may vary slightly in color due to screen settings and 3D printing variations.</p>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Pricing</h2>
          <p>All prices are listed in Indian Rupees (INR). The current price for a personalized 3D printed mobile case is ₹499, inclusive of all taxes and free shipping across India.</p>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Orders</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>All orders are confirmed only after successful payment via Razorpay.</li>
            <li>Once an order is placed, production begins immediately as each case is custom-made.</li>
            <li>You are responsible for providing accurate details including name, mobile model, and delivery address.</li>
          </ul>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Payment</h2>
          <p>We accept payments through Razorpay including UPI, Credit/Debit Cards, Net Banking, and Wallets. All transactions are secure and encrypted.</p>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Intellectual Property</h2>
          <p>All content on this website, including text, graphics, logos, and images, is the property of Persona3D and is protected by intellectual property laws.</p>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Limitation of Liability</h2>
          <p>Persona3D shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products or services.</p>

          <h2 className="text-xl font-bold text-dark mt-8 mb-3">Contact</h2>
          <p>For questions regarding these terms, contact us on WhatsApp: <a href="https://wa.me/919121604063" className="text-primary">+91 91216 04063</a></p>
        </div>
      </div>
    </>
  );
}

export default TermsConditions;
