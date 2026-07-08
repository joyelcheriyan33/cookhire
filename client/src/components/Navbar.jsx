import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar({ onOpenRegisterCook }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#1E665A] border-b border-[#2E7469]">
      <div className="max-w-[1600px] mx-auto h-[88px] lg:h-[82px] px-6 lg:px-10 flex items-center justify-between">

        {/* Logo */}

        <Link to="/" className="flex items-center">
          <h1
            className="text-[32px] lg:text-[45px] font-bold tracking-[-2px]"
            style={{ fontFamily: "sans-serif" }}
          >
            <span className="text-white">Cook</span>
            <span className="text-[#F7941D]">Hire</span>
          </h1>
        </Link>

        {/* Desktop Navigation */}

        <nav className="hidden lg:flex items-center gap-14">

          <Link
            to="/how-it-works"
            className="text-white text-[17px] font-medium hover:text-[#F7941D] transition"
          >
            How It Works
          </Link>

          <Link
            to="/areas"
            className="text-white text-[17px] font-medium hover:text-[#F7941D] transition"
          >
            Areas We Serve
          </Link>

          <button
  onClick={onOpenRegisterCook}
  className="text-white text-[17px] font-medium hover:text-[#F7941D] transition"
>
  Become a Cook
</button>

          <Link
            to="/hire-cook"
            className="bg-[#F7941D] text-white font-semibold text-[17px] px-8 py-3.5 rounded-xl hover:bg-orange-600 transition-all duration-300 shadow-md"
          >
            Hire Now
          </Link>

        </nav>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white"
        >
          {menuOpen ? (
            <X size={42} strokeWidth={2} />
          ) : (
            <Menu size={42} strokeWidth={2} />
          )}
        </button>

      </div>

      {/* Mobile Menu */}

      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="bg-[#1E665A] border-t border-[#2E7469] px-6 py-8 flex flex-col gap-6">

          <Link
            to="/how-it-works"
            onClick={() => setMenuOpen(false)}
            className="text-white text-xl font-medium hover:text-[#F7941D]"
          >
            How It Works
          </Link>

          <Link
            to="/areas"
            onClick={() => setMenuOpen(false)}
            className="text-white text-xl font-medium hover:text-[#F7941D]"
          >
            Areas We Serve
          </Link>

          <button
  onClick={() => {
    setMenuOpen(false);
    onOpenRegisterCook();
  }}
  className="text-left text-white text-xl font-medium hover:text-[#F7941D]"
>
  Become a Cook
</button>

          <Link
            to="/hire-cook"
            onClick={() => setMenuOpen(false)}
            className="bg-[#F7941D] text-white text-center font-semibold text-lg py-4 rounded-xl hover:bg-orange-600 transition"
          >
            Hire Now
          </Link>

        </div>
      </div>
    </header>
  );
}