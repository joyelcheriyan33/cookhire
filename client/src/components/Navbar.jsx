function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#FAF8F3] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <h1
          className="text-4xl"
          style={{ fontFamily: "DM Serif Display" }}
        >
          <span className="text-[#184D47]">Cook</span>
          <span className="text-[#F58220]">Hire</span>
        </h1>

        {/* Navigation */}
        <ul className="hidden lg:flex items-center gap-10 text-[15px] font-medium text-gray-800">
          <li className="cursor-pointer hover:text-[#F58220] transition">
            Find a Cook
          </li>

          <li className="cursor-pointer hover:text-[#F58220] transition">
            Cuisines
          </li>

          <li className="cursor-pointer hover:text-[#F58220] transition">
            How it Works
          </li>

          <li className="cursor-pointer hover:text-[#F58220] transition">
            For Cooks
          </li>
        </ul>

        {/* Button */}
        <button className="bg-[#F58220] hover:bg-orange-600 transition text-white px-7 py-3 rounded-full font-semibold">
          Find a Cook
        </button>
      </div>
    </nav>
  );
}

export default Navbar;