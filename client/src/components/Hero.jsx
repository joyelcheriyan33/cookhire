import { Search, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import frontpage from "../assets/images/frontpage.png";

export default function Hero({ onOpenFindCook }) {
  return (
    <section className="bg-[#1E665A] relative overflow-hidden">

      {/* Background Circles */}

      <div className="absolute -right-40 -top-24 w-[650px] h-[650px] rounded-full bg-[#3A7B63] opacity-40 hidden lg:block"></div>

      <div className="absolute left-[35%] bottom-[-250px] w-[500px] h-[500px] rounded-full bg-[#2B7468] opacity-30 hidden lg:block"></div>

      <div className="max-w-[1600px] mx-auto px-6 lg:px-8 pt-10 lg:pt-16 pb-12 lg:pb-20">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-center">

          {/* LEFT */}

          <div className="text-center lg:text-left order-1">

            <div className="inline-flex items-center border border-[#D48A2F] rounded-full px-5 py-2 text-[#F7941D] tracking-[2px] lg:tracking-[3px] text-[11px] lg:text-sm font-semibold">

              ✦ SERVING ALL 38 CHENNAI LOCALITIES

            </div>

            <h1
              className="mt-8 lg:mt-10 text-[56px] leading-[64px] sm:text-[64px] sm:leading-[70px] lg:text-[82px] lg:leading-[92px] font-bold text-white"
              style={{ fontFamily: "DM Serif Display" }}
            >
              Chennai's #1 Platform
              <br />

              to Hire{" "}

              <span className="text-[#F7941D]">
                Trusted Home
                <br />
                Cooks!
              </span>
            </h1>

            <p className="mt-8 lg:mt-10 text-[#D9E6E1] text-xl sm:text-2xl lg:text-[30px] leading-10 lg:leading-[52px] max-w-3xl mx-auto lg:mx-0">

              From morning tiffin to family feasts find police verified cooks
              in your neighbourhood. South Indian, Chettinad, Jain, and 35+
              cuisines available today.

            </p>

            {/* Search */}

            <div className="mt-10 lg:mt-12 bg-[#5B847D]/70 backdrop-blur rounded-3xl p-4 lg:p-5 border border-[#73998F]">

              <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_auto] gap-4">

                {/* Location */}

                <div className="flex items-center px-4 h-16 rounded-2xl border border-[#88AAA3] lg:border-0">

                  <Search size={22} className="text-white" />

                  <input
                    placeholder="Location"
                    className="ml-4 bg-transparent outline-none w-full text-white placeholder:text-[#D8E5E1] text-lg"
                  />

                </div>

                {/* Cuisine */}

                <div className="flex items-center justify-between px-5 h-16 rounded-2xl border border-[#88AAA3] lg:border-l lg:border-[#88AAA3] lg:rounded-none">

                  <span className="text-white text-lg">
                    Any Cuisine
                  </span>

                  <ChevronDown className="text-white" />

                </div>

                {/* Button */}

                <button
  onClick={onOpenFindCook}
  className="bg-[#F7941D] hover:bg-[#e88310] text-white h-16 rounded-2xl flex items-center justify-center font-semibold text-xl transition duration-300"
>
  Find Cooks
</button>

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="relative order-2">

            <img
              src={frontpage}
              alt="Chef"
              className="
              rounded-[35px]
              lg:rounded-[45px]
              w-full
              h-[420px]
              sm:h-[520px]
              lg:h-[760px]
              object-cover
              shadow-2xl
              "
            />

          </div>

        </div>

      </div>

    </section>
  );
}