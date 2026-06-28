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
    <section className="bg-[#184D47] py-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-end">

          <div>

            <p className="uppercase tracking-wider text-gray-300 text-sm">
              TOP RATED
            </p>

            <h2
              className="text-6xl text-white mt-3"
              style={{ fontFamily: "DM Serif Display" }}
            >
              Featured Cooks
            </h2>

          </div>

          <button className="border border-gray-400 rounded-full px-8 py-4 text-white flex items-center gap-2 hover:bg-white hover:text-[#184D47] transition">
            View all cooks
            <ArrowRight size={18}/>
          </button>

        </div>

        {/* Category Pills */}

        <div className="flex gap-4 mt-12 flex-wrap">

          {categories.map((cat,index)=>(
            <button
              key={cat}
              className={`px-6 py-3 rounded-full border transition ${
                index===0
                ? "bg-[#F58220] text-white border-[#F58220]"
                : "border-gray-400 text-white hover:bg-white hover:text-[#184D47]"
              }`}
            >
              {cat}
            </button>
          ))}

        </div>

        {/* Cards */}

        <div className="grid lg:grid-cols-3 gap-8 mt-14">

          {featuredCooks.map(cook=>(
            <div
              key={cook.id}
              className="rounded-[26px] border border-[#3B665F] bg-[#1A544B] p-6"
            >

              <div className="flex items-center gap-4">

                <img
                  src={cook.image}
                  className="w-16 h-16 rounded-full object-cover"
                  alt=""
                />

                <div>

                  <h3 className="text-white text-2xl font-semibold">
                    {cook.name}
                  </h3>

                  <p className="text-[#9FC1BB]">
                    {cook.cuisine} Specialist
                  </p>

                  <div className="flex items-center gap-2 mt-2">

                    <Star
                      size={15}
                      className="fill-orange-400 text-orange-400"
                    />

                    <span className="text-orange-400">
                      {cook.rating}
                    </span>

                    <span className="text-gray-300">
                      284 reviews
                    </span>

                  </div>

                </div>

              </div>

              {/* Tags */}

              <div className="flex gap-3 mt-8 flex-wrap">

                <span className="bg-[#2A6B60] px-4 py-2 rounded-full text-sm text-white">
                  Idli-Dosa
                </span>

                <span className="bg-[#2A6B60] px-4 py-2 rounded-full text-sm text-white">
                  Sambar
                </span>

                <span className="bg-[#2A6B60] px-4 py-2 rounded-full text-sm text-white">
                  Chettinad
                </span>

              </div>

              <hr className="border-dashed border-[#3B665F] my-8"/>

              <div className="flex justify-between items-end">

                <div>

                  <p className="text-[#9FC1BB] text-sm">
                    Starting From
                  </p>

                  <h2 className="text-white text-3xl font-bold">
                    ₹1500
                    <span className="text-base font-normal">
                      /Meal
                    </span>
                  </h2>

                </div>

                <button className="bg-[#F58220] px-6 py-3 rounded-full text-white font-semibold hover:bg-orange-600">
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