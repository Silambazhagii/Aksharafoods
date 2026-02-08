import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";
// import GheeBottle from "./assets/ghee-bottle.png";
import GheeBottle from "./assets/ghee-bottle.png";


/* ================= ANIMATIONS ================= */
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

/* ================= SOCIAL LINKS ================= */
function SocialLinks() {
  return (
    <div className="flex items-center gap-5 mt-8">
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center
                   hover:scale-110 hover:shadow-xl hover:shadow-green-500/40 transition-all"
      >
        <FaWhatsapp size={22} />
      </a>

      <a
        href="https://www.instagram.com/aksharafoods_999"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-orange-500
                   text-white flex items-center justify-center
                   hover:scale-110 hover:shadow-xl hover:shadow-pink-500/40 transition-all"
      >
        <FaInstagram size={22} />
      </a>

      <a
        href="https://www.facebook.com/share/1FXC6FGzXX/?mibextid=wwXIfr&wa_status_inline=true"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center
                   hover:scale-110 hover:shadow-xl hover:shadow-blue-500/40 transition-all"
      >
        <FaFacebookF size={20} />
      </a>
    </div>
  );
}

/* ================= HOME ================= */
export default function Home() {
  return (
    <div className="w-full bg-white text-gray-800 overflow-x-hidden">
      {/* ================= HERO ================= */}
      <section className="relative px-6 py-32 bg-gradient-to-br from-green-50 via-white to-amber-50 overflow-hidden">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -right-24 w-96 h-96 bg-green-200 rounded-full blur-3xl opacity-40"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-200 rounded-full blur-3xl opacity-40"
        />

        <div className="relative max-w-6xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-7xl font-extrabold leading-tight tracking-tight"
          >
            Dairy That Feels
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">
              Fresh. Honest. Reliable.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="mt-8 text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Akshara Foods delivers a complete range of high-quality dairy
            products — crafted with precision for families who value purity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12 flex flex-col sm:flex-row justify-center gap-5"
          >
            <Link
              to="/products"
              className="bg-green-600 text-white px-12 py-4 rounded-full font-bold shadow-xl shadow-green-200
                         hover:bg-green-700 hover:shadow-2xl hover:-translate-y-1 transition-all"
            >
              Explore Our Dairy Range
            </Link>

            <Link
              to="/contact"
              className="px-12 py-4 rounded-full font-bold border-2 border-gray-200
                         hover:border-green-600 hover:text-green-600 transition-all"
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ================= BRAND STRIP ================= */}
      <section className="py-10 border-y bg-white/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-xs md:text-lg font-bold uppercase tracking-widest text-gray-500">
          <div>🌿 Responsibly Sourced</div>
          <div>🧪 Quality Checked</div>
          <div>🏭 Hygienic Hubs</div>
          <div>❤️ Family Grade</div>
        </div>
      </section>

      {/* ================= WHY AKSHARA ================= */}
      <motion.section
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="px-6 py-28 bg-gray-50/50"
      >
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold">
            The Akshara Foods Edge
          </h2>
          <div className="w-24 h-1.5 bg-green-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            {
              icon: "🥛",
              title: "Fresh Essentials",
              desc: "Fresh milk, yogurt, cheese, butter and more.",
            },
            {
              icon: "🤝",
              title: "Trusted Partners",
              desc: "Collaborating with local farmers to ensure ethical sourcing.",
            },
            {
              icon: "🧼",
              title: "Clean Handling",
              desc: "Hygiene protocols at every processing touchpoint.",
            },
            {
              icon: "🏡",
              title: "Family Focus",
              desc: "Nutrient-dense products designed for every generation.",
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              whileHover={{ y: -10 }}
              className="bg-white rounded-[2rem] p-10 shadow-sm border border-gray-100
                         hover:shadow-2xl hover:shadow-green-100 transition-all"
            >
              <div className="text-5xl mb-6">{item.icon}</div>
              <h3 className="font-bold text-xl mb-3">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ================= PRODUCTS ================= */}
      <section className="px-6 py-28">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our Dairy Portfolio
          </h2>
          <p className="text-lg text-gray-500">
            A premium selection of essentials, crafted for consistency.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
        >
          {[
            { name: "Fresh Milk", icon: <span className="text-6xl">🥛</span> },
            {
              name: "Curd & Buttermilk",
              icon: <span className="text-6xl">🍶</span>,
            },

            {
              name: "Fresh Paneer",
              icon: (
                <div className="flex justify-center items-center">
                  <div className="w-16 h-12 bg-gray-100 border-2 border-gray-200 rounded-md shadow-inner relative">
                    <div className="absolute top-1 left-1 w-2 h-2 bg-gray-200 rounded-full opacity-50"></div>
                  </div>
                </div>
              ),
            },

            { name: "Butter", icon: <span className="text-6xl">🧈</span> },

            {
              name: "Pure Ghee",
              icon: (
                <div className="relative flex justify-center items-center h-20">
                  <img
                    src={GheeBottle}
                    alt="Pure Ghee"
                    className="h-full w-auto object-contain drop-shadow-md"
                  />
                </div>
              ),
            },

            { name: "Cheese", icon: <span className="text-6xl">🧀</span> },

            {
              name: "Flavoured Milk",
              icon: (
                <div className="flex gap-1 items-end justify-center">
                  {/* Rose Milk (Pink) */}
                  <span className="text-4xl filter hue-rotate-[280deg] saturate-150">
                    🥛
                  </span>
                  {/* Badam Milk (Yellow) */}
                  <span className="text-5xl filter sepia saturate-[5] hue-rotate-[10deg]">
                    🥛
                  </span>
                  {/* Pista Milk (Green) */}
                  <span className="text-4xl filter hue-rotate-[60deg] saturate-150">
                    🥛
                  </span>
                </div>
              ),
            },

            {
              name: "Traditional Sweets",
              icon: <span className="text-6xl">🍮</span>,
            },
          ].map((product, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              className="group cursor-pointer bg-white border-2 border-gray-50
                         rounded-[2.5rem] p-10 text-center
                         hover:border-green-200 transition-all
                         shadow-sm hover:shadow-xl"
            >
              <div
                className="mb-6 h-20 flex justify-center items-center
                              group-hover:scale-110 transition-transform"
              >
                {product.icon}
              </div>
              <h3 className="font-bold text-gray-800 tracking-tight">
                {product.name}
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-zinc-950 text-zinc-400 px-6 py-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-14">
          <div className="md:col-span-2">
            <h3 className="text-white text-3xl font-black mb-6">
              AKSHARA FOODS
            </h3>
            <p className="max-w-md text-lg leading-relaxed">
              Redefining dairy standards with a focus on quality, transparency,
              and modern nutrition.
            </p>
            <SocialLinks />
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">
              Navigation
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="hover:text-green-500 transition">Products</li>
              <li className="hover:text-green-500 transition">
                Quality Process
              </li>
              <li className="hover:text-green-500 transition">
                Sustainability
              </li>
              <li className="hover:text-green-500 transition">Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">
              Contact Us
            </h4>
            <p className="text-sm leading-loose">
              📍 Settikarai, Dharmapuri, TamilNadu - 636704
              <br />
              📧 admin@aksharafoods.com <br />
              📞 +91 98765 43210
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-zinc-800 text-center text-xs">
          © {new Date().getFullYear()} Akshara Foods Group. Crafted for
          Excellence.
        </div>
      </footer>

      {/* ================= FLOATING WHATSAPP ================= */}
      <a
        href="https://wa.me/919876543210"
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
