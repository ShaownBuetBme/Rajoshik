import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Field = ({ label, name, type = "text", value, onChange, placeholder, required }) => (
  <div>
    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
      {label}{required && <span className="text-rose-500 ml-0.5">*</span>}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all"
    />
  </div>
);

const initForm = {
  firstName: "", lastName: "", email: "", phone: "",
  address: "", city: "", state: "", zip: "", country: "United States",
  cardNumber: "", expiry: "", cvv: "",
};

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, cartTotal, clearCart } = useCart();
  const [form, setForm] = useState(initForm);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const shipping = cartTotal > 100 ? 0 : cartItems.length > 0 ? 10 : 0;
  const total = cartTotal + shipping;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      clearCart();
    }, 1500);
  };

  if (success) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-3" style={{ fontFamily: "Georgia, serif" }}>
          Order Confirmed!
        </h2>
        <p className="text-slate-500 mb-2">Thank you, {form.firstName || "valued customer"}!</p>
        <p className="text-slate-400 text-sm mb-8">
          Your order has been placed successfully. A confirmation email will be sent to <strong>{form.email || "your email"}</strong>.
        </p>
        <div className="bg-slate-50 rounded-2xl p-5 mb-8 text-left">
          <p className="text-xs text-slate-400 uppercase tracking-wide font-semibold mb-3">Order Details</p>
          <div className="flex justify-between text-sm">
            <span className="text-slate-600">Estimated Delivery</span>
            <span className="font-semibold text-slate-800">5–7 Business Days</span>
          </div>
          <div className="flex justify-between text-sm mt-2">
            <span className="text-slate-600">Order Total</span>
            <span className="font-bold text-rose-600">${total.toFixed(2)}</span>
          </div>
        </div>
        <button
          onClick={() => navigate("/")}
          className="px-8 py-3.5 bg-rose-600 text-white rounded-full font-semibold text-sm hover:bg-rose-700 transition-colors uppercase tracking-wide"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <p className="text-slate-500 mb-4">Your cart is empty.</p>
        <button onClick={() => navigate("/shop")} className="text-rose-600 hover:underline">Go to Shop</button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-slate-800 mb-10" style={{ fontFamily: "Georgia, serif" }}>
        Checkout
      </h1>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Form */}
          <div className="lg:col-span-3 space-y-8">
            {/* Contact */}
            <div>
              <h2 className="text-base font-bold text-slate-700 uppercase tracking-wide mb-5 pb-2 border-b border-slate-100">
                Contact Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="First Name" name="firstName" value={form.firstName} onChange={handleChange} required />
                <Field label="Last Name" name="lastName" value={form.lastName} onChange={handleChange} required />
                <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
                <Field label="Phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" />
              </div>
            </div>

            {/* Shipping */}
            <div>
              <h2 className="text-base font-bold text-slate-700 uppercase tracking-wide mb-5 pb-2 border-b border-slate-100">
                Shipping Address
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Field label="Street Address" name="address" value={form.address} onChange={handleChange} placeholder="123 Main St" required />
                </div>
                <Field label="City" name="city" value={form.city} onChange={handleChange} required />
                <Field label="State / Province" name="state" value={form.state} onChange={handleChange} required />
                <Field label="ZIP / Postal Code" name="zip" value={form.zip} onChange={handleChange} required />
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
                    Country<span className="text-rose-500 ml-0.5">*</span>
                  </label>
                  <select
                    name="country"
                    value={form.country}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-rose-400 bg-white"
                  >
                    {["United States", "Canada", "United Kingdom", "Australia", "Germany", "France", "Other"].map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Payment */}
            <div>
              <h2 className="text-base font-bold text-slate-700 uppercase tracking-wide mb-5 pb-2 border-b border-slate-100">
                Payment Details
              </h2>
              <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-4 text-xs text-amber-700 flex items-center gap-2">
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                This is a demo store. No real payment is processed.
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Field
                    label="Card Number"
                    name="cardNumber"
                    value={form.cardNumber}
                    onChange={handleChange}
                    placeholder="1234 5678 9012 3456"
                    required
                  />
                </div>
                <Field label="Expiry Date" name="expiry" value={form.expiry} onChange={handleChange} placeholder="MM / YY" required />
                <Field label="CVV" name="cvv" value={form.cvv} onChange={handleChange} placeholder="•••" required />
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-slate-50 rounded-2xl p-6 sticky top-24">
              <h2 className="text-base font-bold text-slate-800 uppercase tracking-wide mb-5">Order Summary</h2>

              <div className="space-y-3 mb-5 max-h-72 overflow-y-auto pr-1">
                {cartItems.map((item, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="w-14 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-700 leading-tight line-clamp-1">{item.product.name}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{item.size} · Qty {item.quantity}</p>
                      <p className="text-xs font-bold text-slate-800 mt-1">${(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-200 pt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Shipping</span>
                  <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>
                    {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span className="text-rose-600">${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full mt-6 py-4 rounded-2xl font-semibold text-sm uppercase tracking-wide transition-all ${
                  loading
                    ? "bg-slate-400 text-white cursor-wait"
                    : "bg-rose-600 text-white hover:bg-rose-700 active:scale-95"
                }`}
              >
                {loading ? "Placing Order..." : `Place Order · $${total.toFixed(2)}`}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
