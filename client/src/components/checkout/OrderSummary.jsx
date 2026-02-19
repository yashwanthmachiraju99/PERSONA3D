import { FaShieldAlt, FaTruck, FaUndo } from 'react-icons/fa';

function OrderSummary() {
  const productImage = import.meta.env.VITE_PRODUCT_IMAGE_URL;

  return (
    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 sticky top-24">
      <h3 className="text-lg font-bold text-dark mb-4">Order Summary</h3>

      {/* Product */}
      <div className="flex gap-4 pb-4 border-b border-gray-200">
        <div className="w-20 h-20 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
          {productImage ? (
            <img src={productImage} alt="Mobile Case" className="w-full h-full object-cover rounded-xl" />
          ) : (
            <span className="text-3xl">📱</span>
          )}
        </div>
        <div>
          <p className="font-semibold text-dark">Personalized 3D Printed Mobile Case</p>
          <p className="text-gray-400 text-sm mt-1">Custom name print</p>
          <p className="text-gray-400 text-sm">Qty: 1</p>
        </div>
      </div>

      {/* Price */}
      <div className="py-4 border-b border-gray-200 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Subtotal</span>
          <span className="text-dark">₹499</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Shipping</span>
          <span className="text-green-600 font-medium">FREE</span>
        </div>
      </div>

      <div className="flex justify-between py-4 border-b border-gray-200">
        <span className="text-lg font-bold text-dark">Total</span>
        <span className="text-lg font-bold text-primary">₹499</span>
      </div>

      {/* Trust */}
      <div className="mt-4 space-y-3">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <FaShieldAlt className="text-green-500" />
          <span>100% Secure Payment</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <FaTruck className="text-blue-500" />
          <span>Free Delivery Across India</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <FaUndo className="text-orange-500" />
          <span>Easy Returns & Refunds</span>
        </div>
      </div>
    </div>
  );
}

export default OrderSummary;
