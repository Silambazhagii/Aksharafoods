import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <header className="absolute top-0 w-full z-50 px-6 py-6 border-b border-transparent bg-transparent">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-2xl font-black tracking-tight text-gray-900 border-2 border-transparent hover:border-b-green-600 transition-all">
          AKSHARA<span className="text-green-600">FOODS</span>
        </Link>
        <nav className="hidden md:flex items-center gap-4 font-semibold text-gray-700">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`px-6 py-2.5 rounded-full transition-all duration-300 ${
                location.pathname === link.path
                  ? "bg-green-600 text-white shadow-md"
                  : "bg-transparent hover:bg-green-50 hover:text-green-700"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
