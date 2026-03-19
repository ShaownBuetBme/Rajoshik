import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

const CATEGORIES = ["All", "Men", "Women", "Kids", "Accessories"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

function Filters({ selectedCategory, onCategoryChange, priceMax, onPriceChange, selectedSizes, onToggleSize, onClearSizes }) {
  return (
    <div className="space-y-8">
      {/* Category */}
      <div>
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest mb-3">Category</h3>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
            <label key={cat} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="category"
                checked={selectedCategory === cat}
                onChange={() => onCategoryChange(cat)}
                className="accent-rose-600"
              />
              <span className={`text-sm ${selectedCategory === cat ? "text-rose-600 font-semibold" : "text-slate-600 group-hover:text-rose-500"} transition-colors`}>
                {cat}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest mb-3">
          Max Price: <span className="text-rose-600">${priceMax}</span>
        </h3>
        <input
          type="range"
          min={20}
          max={300}
          value={priceMax}
          onChange={(e) => onPriceChange(Number(e.target.value))}
          className="w-full accent-rose-600"
        />
        <div className="flex justify-between text-xs text-slate-400 mt-1">
          <span>$20</span>
          <span>$300</span>
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest mb-3">Size</h3>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() => onToggleSize(size)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
                selectedSizes.includes(size)
                  ? "bg-rose-600 text-white border-rose-600"
                  : "border-slate-200 text-slate-600 hover:border-rose-400 hover:text-rose-500"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
        {selectedSizes.length > 0 && (
          <button
            onClick={onClearSizes}
            className="mt-2 text-xs text-slate-400 hover:text-rose-500"
          >
            Clear sizes
          </button>
        )}
      </div>
    </div>
  );
}

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get("category") || "All";

  const [selectedCategory, setSelectedCategory] = useState(
    CATEGORIES.includes(urlCategory) ? urlCategory : "All"
  );
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [priceMax, setPriceMax] = useState(300);
  const [sortBy, setSortBy] = useState("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (cat === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const filtered = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== "All") {
      list = list.filter((p) => p.category === selectedCategory);
    }
    list = list.filter((p) => p.price <= priceMax);
    if (selectedSizes.length > 0) {
      list = list.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)));
    }

    switch (sortBy) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return list;
  }, [selectedCategory, selectedSizes, priceMax, sortBy]);

  const filterProps = {
    selectedCategory,
    onCategoryChange: handleCategoryChange,
    priceMax,
    onPriceChange: setPriceMax,
    selectedSizes,
    onToggleSize: toggleSize,
    onClearSizes: () => setSelectedSizes([]),
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800" style={{ fontFamily: "Georgia, serif" }}>
          {selectedCategory === "All" ? "All Products" : selectedCategory}
        </h1>
        <p className="text-slate-500 mt-1">{filtered.length} products found</p>
      </div>

      <div className="flex gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-56 shrink-0">
          <div className="sticky top-24">
            <Filters {...filterProps} />
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-6 gap-4">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-2 text-sm text-slate-600 border border-slate-200 px-4 py-2 rounded-lg hover:border-rose-400"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 010 2H4a1 1 0 01-1-1zM6 10h12M9 16h6" />
              </svg>
              Filters
            </button>
            <div className="flex items-center gap-2 ml-auto">
              <label className="text-sm text-slate-500 whitespace-nowrap">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm text-slate-700 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-rose-400 bg-white"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-slate-400">
              <svg className="w-16 h-16 mx-auto mb-4 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p>No products match your filters.</p>
              <button
                onClick={() => { handleCategoryChange("All"); setSelectedSizes([]); setPriceMax(300); }}
                className="mt-3 text-rose-600 hover:underline text-sm"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5 sm:gap-7">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <>
          <div className="fixed inset-0 bg-black/40 z-40" onClick={() => setMobileFiltersOpen(false)} />
          <div className="fixed left-0 top-0 h-full w-72 bg-white z-50 shadow-2xl overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-semibold text-slate-800 uppercase tracking-wide text-sm">Filters</h2>
              <button onClick={() => setMobileFiltersOpen(false)} className="text-slate-400 hover:text-slate-700">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <Filters {...filterProps} />
            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-8 w-full bg-rose-600 text-white py-3 rounded-xl font-semibold text-sm"
            >
              Show {filtered.length} Results
            </button>
          </div>
        </>
      )}
    </div>
  );
}
