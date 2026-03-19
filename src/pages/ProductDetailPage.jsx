import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";

function StarRating({ rating, count }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-4 h-4 ${star <= Math.round(rating) ? "text-amber-400" : "text-slate-200"}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <span className="text-sm text-slate-500">{rating} ({count} reviews)</span>
    </div>
  );
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, setIsCartOpen } = useCart();

  const product = products.find((p) => p.id === Number(id));

  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-700">Product not found</h2>
        <button onClick={() => navigate("/shop")} className="mt-4 text-rose-600 hover:underline">
          Back to Shop
        </button>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const onSale = product.originalPrice && product.originalPrice > product.price;

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    const color = selectedColor || product.colors[0];
    addToCart(product, selectedSize, color, quantity);
    setAdded(true);
    setIsCartOpen(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-400 mb-8">
        <button onClick={() => navigate("/")} className="hover:text-rose-500">Home</button>
        <span>/</span>
        <button onClick={() => navigate(`/shop?category=${product.category}`)} className="hover:text-rose-500">{product.category}</button>
        <span>/</span>
        <span className="text-slate-600">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Image */}
        <div className="space-y-4">
          <div className="relative rounded-2xl overflow-hidden bg-slate-100 aspect-square">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {onSale && (
              <span className="absolute top-4 left-4 bg-rose-600 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase">
                Sale
              </span>
            )}
          </div>
        </div>

        {/* Details */}
        <div>
          <p className="text-rose-500 text-xs uppercase tracking-widest font-semibold mb-2">{product.category}</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-3" style={{ fontFamily: "Georgia, serif" }}>
            {product.name}
          </h1>
          <StarRating rating={product.rating} count={product.reviewCount} />

          {/* Price */}
          <div className="flex items-baseline gap-3 mt-5 mb-6">
            <span className="text-3xl font-bold text-slate-800">${product.price.toFixed(2)}</span>
            {onSale && (
              <>
                <span className="text-lg text-slate-400 line-through">${product.originalPrice.toFixed(2)}</span>
                <span className="text-sm text-rose-600 font-semibold">
                  Save ${(product.originalPrice - product.price).toFixed(2)}
                </span>
              </>
            )}
          </div>

          {/* Color Selector */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Color</h3>
              {selectedColor && <span className="text-sm text-slate-500">{selectedColor.name}</span>}
            </div>
            <div className="flex gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  title={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`w-9 h-9 rounded-full border-2 transition-all ${
                    selectedColor?.name === color.name
                      ? "border-slate-800 scale-110 shadow-md"
                      : "border-transparent hover:border-slate-300"
                  }`}
                  style={{ backgroundColor: color.hex, boxShadow: color.hex === "#ffffff" ? "inset 0 0 0 1px #e2e8f0" : undefined }}
                />
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Size</h3>
              {sizeError && <span className="text-xs text-rose-600">Please select a size</span>}
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => { setSelectedSize(size); setSizeError(false); }}
                  className={`px-4 py-2 text-sm font-medium rounded-lg border-2 transition-all ${
                    selectedSize === size
                      ? "bg-slate-900 text-white border-slate-900"
                      : "border-slate-200 text-slate-600 hover:border-rose-400 hover:text-rose-600"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-2">Quantity</h3>
            <div className="inline-flex items-center border-2 border-slate-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-11 h-11 flex items-center justify-center text-slate-600 hover:bg-slate-50 text-lg font-light"
              >
                −
              </button>
              <span className="w-12 text-center font-semibold text-slate-800">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-11 h-11 flex items-center justify-center text-slate-600 hover:bg-slate-50 text-lg font-light"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className={`w-full py-4 rounded-2xl font-semibold text-sm uppercase tracking-wider transition-all transform active:scale-95 ${
              added
                ? "bg-green-600 text-white"
                : "bg-slate-900 text-white hover:bg-rose-600"
            }`}
          >
            {added ? "✓ Added to Bag" : "Add to Bag"}
          </button>

          {/* Description */}
          <div className="mt-8 pt-8 border-t border-slate-100">
            <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-3">Description</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{product.description}</p>
          </div>

          {/* Tags */}
          <div className="mt-6 flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-500 text-xs rounded-full capitalize">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* You Might Also Like */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl font-bold text-slate-800 mb-8 text-center" style={{ fontFamily: "Georgia, serif" }}>
            You Might Also Like
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-7">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
