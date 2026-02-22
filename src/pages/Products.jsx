import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaSearch, FaWhatsapp } from "react-icons/fa";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Premium Sona Masoori Rice",
    description: "High-quality organic rice, aged to perfection for the best aroma and taste.",
    price: "₹120/kg",
    category: "Grains",
    icon: "🌾"
  },
  {
    id: 2,
    name: "Pure Desi Ghee",
    description: "Traditional bilona churned ghee, rich in aroma and essential nutrients. Great for daily use.",
    price: "₹750/kg",
    category: "Dairy",
    image: "/images/rice.jpg", // The user used this in example, if it fails to load the Icon will show
    icon: "🏺"
  },
  {
    id: 3,
    name: "Fresh Farm Paneer",
    description: "Soft and creamy malai paneer made from pure cow's milk daily.",
    price: "₹350/kg",
    category: "Dairy",
    icon: "🧀"
  },
  {
    id: 4,
    name: "Organic Honey",
    description: "Raw, unfiltered honey sourced directly from wild forest bees.",
    price: "₹450/500g",
    category: "Pantry",
    icon: "🍯"
  },
  {
    id: 5,
    name: "Cold Pressed Groundnut Oil",
    description: "100% pure cold-pressed oil, retaining all natural flavor and health benefits.",
    price: "₹280/L",
    category: "Oils",
    icon: "🥜"
  },
  {
    id: 6,
    name: "Fresh Thick Curd",
    description: "Probiotic-rich thick curd, set naturally without any artificial thickeners.",
    price: "₹80/kg",
    category: "Dairy",
    icon: "🥣"
  }
];

const CATEGORIES = ["All", "Dairy", "Grains", "Oils", "Pantry"];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredProducts = MOCK_PRODUCTS.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full bg-slate-50 min-h-screen text-gray-800 overflow-x-hidden font-sans flex flex-col">
      <Navbar />

      {/* ================= HERO ================= */}
      <section className="relative px-6 pt-40 pb-20 bg-gradient-to-br from-green-50 via-white to-amber-50 overflow-hidden">
        {/* Animated Background Blobs */}
        <motion.div
           animate={{ rotate: 360 }}
           transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
           className="absolute -top-40 -right-40 w-[30rem] h-[30rem] bg-green-200 rounded-full blur-[100px] opacity-50"
        />
        <motion.div
           animate={{ rotate: -360 }}
           transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
           className="absolute top-40 -left-20 w-[20rem] h-[20rem] bg-amber-200 rounded-full blur-[80px] opacity-40"
        />

        <div className="relative max-w-4xl mx-auto text-center z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight text-gray-900"
          >
            Our Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">Products</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Discover the finest selection of dairy and organic pantry essentials. Crafted by AksharaFoods with quality, purity, and your health in mind.
          </motion.p>
        </div>
      </section>

      {/* ================= FILTER & SEARCH ================= */}
      <section className="px-6 py-8 relative z-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-4 rounded-3xl shadow-sm border border-gray-100">
          
          {/* Categories */}
          <div className="flex flex-wrap items-center gap-2 justify-center md:justify-start w-full md:w-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${
                  activeCategory === cat 
                    ? "bg-green-600 text-white shadow-lg shadow-green-200" 
                    : "bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-gray-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-transparent rounded-xl text-sm focus:outline-none focus:border-green-300 focus:ring-4 focus:ring-green-100 transition-all font-medium placeholder-gray-400 text-gray-700"
            />
          </div>
        </div>
      </section>

      {/* ================= PRODUCT GRID ================= */}
      <section className="px-6 py-12 mb-20 flex-1">
        <div className="max-w-6xl mx-auto">
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))
              ) : (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="col-span-full mx-auto text-center py-20 w-full"
                >
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">No products found</h3>
                  <p className="text-gray-500">Try adjusting your search or category filters.</p>
                  <button 
                    onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
                    className="mt-6 text-green-600 font-bold hover:underline cursor-pointer"
                  >
                    Clear all filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <Footer />

      {/* ================= FLOATING WHATSAPP ================= */}
      <a
        href="https://wa.me/7806807919"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-600 text-white
                   flex items-center justify-center shadow-2xl
                   hover:scale-110 hover:shadow-green-500/50 transition-all"
      >
        <FaWhatsapp size={26} />
      </a>
    </div>
  );
}
