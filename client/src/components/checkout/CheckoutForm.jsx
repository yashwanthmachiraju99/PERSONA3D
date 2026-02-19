import { useState } from 'react';
import { MOBILE_BRANDS } from '../../data/mobileModels';
import { validateCheckoutForm } from '../../utils/validators';

const brandOptions = Object.values(MOBILE_BRANDS);

function CheckoutForm({ onSubmit, loading }) {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    address: '',
    pincode: '',
    brand: '',
    model: '',
    personalization: '',
  });
  const [errors, setErrors] = useState({});

  const selectedBrand = brandOptions.find((b) => b.name === form.brand);
  const modelOptions = selectedBrand?.models || [];

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'brand' ? { model: '' } : {}),
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validateCheckoutForm(form);
    if (!isValid) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(form);
  }

  const inputClass = (field) =>
    `w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors ${
      errors[field] ? 'border-red-400 bg-red-50' : 'border-gray-300'
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <h2 className="text-2xl font-bold text-dark mb-6">Delivery Details</h2>

      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter your full name"
          className={inputClass('name')}
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
      </div>

      {/* Mobile & Email row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Mobile Number *</label>
          <input
            type="tel"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
            placeholder="10-digit mobile number"
            maxLength={10}
            className={inputClass('mobile')}
          />
          {errors.mobile && <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="your@email.com"
            className={inputClass('email')}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>
      </div>

      {/* Address */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Address *</label>
        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="House/Flat No., Street, Area, City, State"
          rows={3}
          className={inputClass('address')}
        />
        {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
      </div>

      {/* Pincode */}
      <div className="max-w-xs">
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Pincode *</label>
        <input
          type="text"
          name="pincode"
          value={form.pincode}
          onChange={handleChange}
          placeholder="6-digit pincode"
          maxLength={6}
          className={inputClass('pincode')}
        />
        {errors.pincode && <p className="text-red-500 text-sm mt-1">{errors.pincode}</p>}
      </div>

      <hr className="border-gray-200" />

      <h2 className="text-2xl font-bold text-dark">Phone Details</h2>

      {/* Brand & Model */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Mobile Company *</label>
          <select
            name="brand"
            value={form.brand}
            onChange={handleChange}
            className={inputClass('brand')}
          >
            <option value="">Select brand</option>
            {brandOptions.map((brand) => (
              <option key={brand.slug} value={brand.name}>{brand.name}</option>
            ))}
          </select>
          {errors.brand && <p className="text-red-500 text-sm mt-1">{errors.brand}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Mobile Model *</label>
          <select
            name="model"
            value={form.model}
            onChange={handleChange}
            disabled={!form.brand}
            className={inputClass('model')}
          >
            <option value="">{form.brand ? 'Select model' : 'Select brand first'}</option>
            {modelOptions.map((model) => (
              <option key={model} value={model}>{model}</option>
            ))}
          </select>
          {errors.model && <p className="text-red-500 text-sm mt-1">{errors.model}</p>}
        </div>
      </div>

      {/* Personalization */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Name on Case *</label>
        <input
          type="text"
          name="personalization"
          value={form.personalization}
          onChange={handleChange}
          placeholder="The name to print on your case"
          className={inputClass('personalization')}
        />
        {errors.personalization && <p className="text-red-500 text-sm mt-1">{errors.personalization}</p>}
        <p className="text-gray-400 text-sm mt-1">This name will be 3D printed on your case</p>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-primary hover:bg-primary-dark text-white font-bold text-lg py-4 rounded-xl transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? 'Processing...' : 'Pay ₹499 - Place Order'}
      </button>

      <p className="text-center text-gray-400 text-sm">
        Secure payment powered by Razorpay
      </p>
    </form>
  );
}

export default CheckoutForm;
