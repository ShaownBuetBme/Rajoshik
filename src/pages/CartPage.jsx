import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  const shipping = cartTotal > 100 ? 0 : cartItems.length > 0 ? 10 : 0;
  const total = cartTotal + shipping;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-slate-800 mb-10" style={{ fontFamily: "Georgia, serif" }}>
        Shopping Bag
      </h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-24">
          <svg className="w-20 h-20 text-slate-200 mx-auto mb-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <h2 className="text-xl font-semibold text-slate-700 mb-3">Your bag is empty</h2>
          <p className="text-slate-400 mb-6">Looks like you haven&apos;t added anything yet.</p>
          <button
            onClick={() => navigate("/shop")}
            className="px-8 py-3.5 bg-rose-600 text-white rounded-full font-semibold text-sm hover:bg-rose-700 transition-colors uppercase tracking-wide"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="lg:grid lg:grid-cols-3 lg:gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-5">
            {cartItems.map((item, idx) => (
              <div key={idx} className="flex gap-5 p-5 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <div
                  className="w-24 h-28 sm:w-28 sm:h-32 rounded-xl overflow-hidden bg-slate-100 cursor-pointer shrink-0"
                  onClick={() => navigate(`/product/${item.product.id}`)}
                >
                  <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-rose-500 uppercase tracking-wider font-medium">{item.product.category}</p>
                      <h3
                        className="text-sm sm:text-base font-semibold text-slate-800 mt-0.5 cursor-pointer hover:text-rose-600 transition-colors"
                        onClick={() => navigate(`/product/${item.product.id}`)}
                      >
                        {item.product.name}
                      </h3>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                      className="text-slate-300 hover:text-rose-500 transition-colors ml-3 shrink-0"
                      aria-label="Remove"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <p className="text-xs text-slate-400 mt-1.5">
                    {item.size && `Size: ${item.size}`}
                    {item.color && ` · Color: ${item.color.name}`}
                  </p>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-slate-50"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-slate-50"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-bold text-slate-800">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={() => navigate("/shop")}
              className="flex items-center gap-2 text-sm text-slate-500 hover:text-rose-600 transition-colors mt-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Continue Shopping
            </button>
          </div>

          {/* Order Summary */}
          <div className="mt-8 lg:mt-0">
            <div className="bg-slate-50 rounded-2xl p-6 sticky top-24">
              <h2 className="text-base font-bold text-slate-800 uppercase tracking-wide mb-5">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Subtotal ({cartItems.length} items)</span>
                  <span className="font-medium">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Shipping</span>
                  <span className={`font-medium ${shipping === 0 ? "text-green-600" : ""}`}>
                    {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-slate-400">Free shipping on orders over $100</p>
                )}
                <div className="border-t border-slate-200 pt-3 flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span className="text-rose-600">${total.toFixed(2)}</span>
                </div>
              </div>
              <button
                onClick={() => navigate("/checkout")}
                className="w-full mt-6 bg-slate-900 text-white py-4 rounded-2xl font-semibold text-sm hover:bg-rose-600 transition-colors uppercase tracking-wide"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
