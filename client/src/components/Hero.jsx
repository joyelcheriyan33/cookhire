import chef from "../assets/images/chef.png";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="bg-[#FAF8F3] pt-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>

          <span className="inline-block bg-[#E8F0EC] text-[#184D47] text-sm font-semibold px-4 py-2 rounded-full">
            ✦ Trusted by 12,000+ households
          </span>

          <h1
            className="mt-6 text-5xl lg:text-7xl leading-tight"
            style={{ fontFamily: "DM Serif Display" }}
          >
            Hire a{" "}
            <span className="text-[#F58220]">
              Professional Cook
            </span>{" "}
            for Your Home
          </h1>

          <p className="mt-6 text-gray-600 text-lg max-w-xl">
            From daily tiffin to grand celebrations, find vetted,
            skilled cooks who bring authentic flavours right to your
            kitchen.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
  to="/hire-cook"
  className="bg-[#F58220] text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-600 transition"
>
  Find Cooks
</Link>

            <button className="border border-[#184D47] text-[#184D47] px-8 py-4 rounded-full font-semibold hover:bg-[#184D47] hover:text-white transition">
              Watch how it works
            </button>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              <img
                className="w-10 h-10 rounded-full border-2 border-white"
                src="https://i.pravatar.cc/100?img=11"
              />
              <img
                className="w-10 h-10 rounded-full border-2 border-white"
                src="https://i.pravatar.cc/100?img=22"
              />
              <img
                className="w-10 h-10 rounded-full border-2 border-white"
                src="https://i.pravatar.cc/100?img=33"
              />
            </div>

            <p className="font-medium">
              200+ verified cooks across Tamil Nadu
            </p>
          </div>

        </div>

        {/* Right Side */}

        <div className="relative">

          <div className="rounded-[35px] overflow-hidden shadow-xl">
            <img
              src={chef}
              className="w-full object-cover"
              alt="Chef"
            />
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;