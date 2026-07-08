import { ArrowRight, Star } from "lucide-react";
import featuredCooks from "../data/featuredCooks";

const categories = [
  "All",
  "South Indian",
  "North Indian",
  "Mughlai",
  "Bengali",
];

export default function FeaturedCooks() {
  return (
    <section className="bg-[#184D47] py-16 md:py-24">

      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}

        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6">

          <div>

            <p className="uppercase tracking-[4px] text-[#F6A23C] text-sm font-semibold">
              TOP RATED
            </p>

            <h2
              className="mt-3 text-4xl md:text-5xl lg:text-6xl text-white leading-tight"
              style={{ fontFamily: "DM Serif Display" }}
            >
              Featured Cooks
            </h2>

          </div>

          <button className="self-start lg:self-auto border border-gray-400 rounded-full px-7 py-3 text-white flex items-center gap-2 hover:bg-white hover:text-[#184D47] transition">

            View All

            <ArrowRight size={18} />

          </button>

        </div>

        {/* Categories */}

        <div className="flex gap-3 mt-10 overflow-x-auto pb-2 scrollbar-hide">

          {categories.map((cat, index) => (

            <button
              key={cat}
              className={`whitespace-nowrap px-6 py-3 rounded-full transition ${
                index === 0
                  ? "bg-[#F58220] text-white"
                  : "bg-[#255F58] text-white hover:bg-[#F58220]"
              }`}
            >
              {cat}
            </button>

          ))}

        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-12">

          {featuredCooks.map((cook) => (

            <div
              key={cook.id}
              className="
                bg-[#21584F]
                rounded-3xl
                p-6
                hover:-translate-y-2
                hover:shadow-2xl
                transition
                duration-300
              "
            >

              {/* Profile */}

              <div className="flex items-center gap-4">

                <img
                  src={cook.image}
                  alt={cook.name}
                  className="w-20 h-20 rounded-full object-cover border-4 border-[#F58220]"
                />

                <div>

                  <h3 className="text-white text-xl font-bold">
                    {cook.name}
                  </h3>

                  <p className="text-[#B7D0CA]">
                    {cook.cuisine} Specialist
                  </p>

                  <div className="flex items-center gap-2 mt-2">

                    <Star
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />

                    <span className="text-yellow-400 font-semibold">
                      {cook.rating}
                    </span>

                    <span className="text-gray-300 text-sm">
                      (284)
                    </span>

                  </div>

                </div>

              </div>

              {/* Tags */}

              <div className="flex flex-wrap gap-3 mt-8">

                <span className="bg-[#2F7067] rounded-full px-4 py-2 text-white text-sm">
                  Idli-Dosa
                </span>

                <span className="bg-[#2F7067] rounded-full px-4 py-2 text-white text-sm">
                  Chettinad
                </span>

                <span className="bg-[#2F7067] rounded-full px-4 py-2 text-white text-sm">
                  Meals
                </span>

              </div>

              <hr className="my-8 border-[#356C63]" />

              {/* Price */}

              <div className="flex justify-between items-center">

                <div>

                  <p className="text-[#A7C5BF] text-sm">
                    Starting From
                  </p>

                  <h2 className="text-white text-2xl font-bold">
                    ₹1500
                    <span className="text-base font-normal">
                      /Meal
                    </span>
                  </h2>

                </div>

                <button className="bg-[#F58220] hover:bg-orange-600 px-6 py-3 rounded-full text-white font-semibold transition">

                  Hire Now

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}