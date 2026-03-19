import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 ${star <= Math.round(rating) ? "text-amber-400" : "text-slate-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart, setIsCartOpen } = useCart();
  const [hovered, setHovered] = useState(false);

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    const defaultSize = product.sizes[0];
    const defaultColor = product.colors[0];
    addToCart(product, defaultSize, defaultColor, 1);
    setIsCartOpen(true);
  };

  const onSale = product.originalPrice && product.originalPrice > product.price;

  return (
    <div
      className="group cursor-pointer"
      onClick={() => navigate(`/product/${product.id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-xl bg-slate-100 aspect-[3/4]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500"
          style={{ transform: hovered ? "scale(1.08)" : "scale(1)" }}
        />

        {onSale && (
          <span className="absolute top-3 left-3 bg-rose-600 text-white text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wide">
            Sale
          </span>
        )}

        {/* Quick Add Overlay */}
        <div
          className={`absolute inset-x-0 bottom-0 p-4 transition-all duration-300 ${
            hovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <button
            onClick={handleQuickAdd}
            className="w-full bg-white text-slate-800 text-sm font-semibold py-2.5 rounded-lg hover:bg-rose-600 hover:text-white transition-colors shadow-lg uppercase tracking-wide"
          >
            Quick Add
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="mt-3 px-1">
        <p className="text-xs text-rose-500 uppercase tracking-wider font-medium mb-1">
          {product.category}
        </p>
        <h3 className="text-sm font-semibold text-slate-800 leading-tight group-hover:text-rose-600 transition-colors line-clamp-1">
          {product.name}
        </h3>
        <div className="flex items-center gap-1.5 mt-1 mb-2">
          <StarRating rating={product.rating} />
          <span className="text-xs text-slate-400">({product.reviewCount})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-slate-800">${product.price.toFixed(2)}</span>
          {onSale && (
            <span className="text-xs text-slate-400 line-through">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
