import { useState } from "react";
import { useNavigate } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

const categories = [
  {
    name: "Women",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600",
    color: "from-rose-400 to-pink-600",
  },
  {
    name: "Men",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600",
    color: "from-slate-500 to-slate-800",
  },
  {
    name: "Kids",
    image: "https://images.unsplash.com/photo-1519278409-1f56ab241a99?w=600",
    color: "from-amber-400 to-orange-500",
  },
  {
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    color: "from-violet-400 to-purple-700",
  },
];

const featured = products.slice(0, 8);

export default function HomePage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-rose-900 min-h-[90vh] flex items-center">
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-slate-800/60 to-rose-900/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-rose-300 text-sm font-semibold uppercase tracking-widest mb-4">
            New Season Collection
          </p>
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Discover Your
            <br />
            <span className="text-rose-400">Style</span>
          </h1>
          <p className="text-slate-300 text-lg sm:text-xl max-w-xl mx-auto mb-10">
            Premium clothing for every occasion. Timeless designs, exceptional quality.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate("/shop")}
              className="px-10 py-4 bg-rose-600 text-white font-semibold rounded-full hover:bg-rose-700 transition-all transform hover:scale-105 text-sm uppercase tracking-wider shadow-lg"
            >
              Shop Now
            </button>
            <button
              onClick={() => navigate("/shop")}
              className="px-10 py-4 border-2 border-white/40 text-white font-semibold rounded-full hover:border-rose-400 hover:text-rose-400 transition-all text-sm uppercase tracking-wider backdrop-blur-sm"
            >
              View Collection
            </button>
          </div>
        </div>
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800" style={{ fontFamily: "Georgia, serif" }}>
            Shop by Category
          </h2>
          <p className="text-slate-500 mt-2">Find what you&apos;re looking for</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <div
              key={cat.name}
              onClick={() => navigate(`/shop?category=${cat.name}`)}
              className="relative cursor-pointer rounded-2xl overflow-hidden group aspect-[3/4]"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} opacity-40 group-hover:opacity-60 transition-opacity`} />
              <div className="absolute inset-0 flex items-end p-5">
                <div>
                  <h3 className="text-white text-xl font-bold uppercase tracking-wide">{cat.name}</h3>
                  <p className="text-white/70 text-sm mt-1 group-hover:text-white transition-colors">Shop Now →</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Banner */}
      <section className="bg-gradient-to-r from-rose-600 to-pink-700 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-rose-100 text-sm uppercase tracking-widest mb-2 font-semibold">Limited Time Offer</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: "Georgia, serif" }}>
            NEW SEASON ARRIVALS
          </h2>
          <p className="text-rose-100 text-xl mt-2 mb-6">Up to 40% Off Selected Styles</p>
          <button
            onClick={() => navigate("/shop")}
            className="px-8 py-3.5 bg-white text-rose-600 font-semibold rounded-full hover:bg-rose-50 transition-colors text-sm uppercase tracking-wide shadow-md"
          >
            Shop the Sale
          </button>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-slate-800" style={{ fontFamily: "Georgia, serif" }}>
              Featured Products
            </h2>
            <p className="text-slate-500 mt-2">Handpicked favourites for you</p>
          </div>
          <button
            onClick={() => navigate("/shop")}
            className="text-rose-600 text-sm font-semibold hover:underline hidden sm:block"
          >
            View All →
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-7">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-10 sm:hidden">
          <button
            onClick={() => navigate("/shop")}
            className="text-rose-600 text-sm font-semibold hover:underline"
          >
            View All Products →
          </button>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "Georgia, serif" }}>
            Stay in the Loop
          </h2>
          <p className="text-slate-400 mb-8">
            Subscribe to receive exclusive offers, style inspiration, and early access to new arrivals.
          </p>
          {subscribed ? (
            <div className="bg-rose-600/20 border border-rose-500/40 rounded-2xl p-6">
              <p className="text-rose-300 font-semibold">🎉 Thank you for subscribing!</p>
              <p className="text-slate-400 text-sm mt-1">Check your inbox for a welcome gift.</p>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-5 py-3.5 rounded-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 text-sm"
              />
              <button
                type="submit"
                className="px-7 py-3.5 bg-rose-600 text-white font-semibold rounded-full hover:bg-rose-700 transition-colors text-sm uppercase tracking-wide whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
