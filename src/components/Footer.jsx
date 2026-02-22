import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";

export function SocialLinks() {
  return (
    <div className="flex items-center gap-5 mt-8">
      <a
        href="https://wa.me/7806807919"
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

export default function Footer() {
  return (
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
            <li className="hover:text-green-500 transition cursor-pointer">Products</li>
            <li className="hover:text-green-500 transition cursor-pointer">Quality Process</li>
            <li className="hover:text-green-500 transition cursor-pointer">Sustainability</li>
            <li className="hover:text-green-500 transition cursor-pointer">Contact</li>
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
            📞 7806807919
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-zinc-800 text-center text-xs">
        © {new Date().getFullYear()} Akshara Foods Group. Crafted for
        Excellence.
      </div>
    </footer>
  );
}
