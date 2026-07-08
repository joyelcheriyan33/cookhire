import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-[#FAF8F3] py-16 md:py-20 lg:py-28">

      <div className="max-w-[1450px] mx-auto px-5 sm:px-8">

        <div className="bg-[#0E4C43] rounded-[28px] lg:rounded-[42px] py-14 md:py-20 lg:py-24 px-6 md:px-10 text-center">

          {/* Small Heading */}

          <p className="uppercase tracking-[4px] text-[#F7941D] font-bold text-xs sm:text-sm">

            GET STARTED

          </p>

          {/* Main Heading */}

          <h2
            className="mt-5 text-4xl sm:text-5xl lg:text-[62px] lg:leading-[72px] leading-tight text-white"
            style={{ fontFamily: "DM Serif Display" }}
          >
            Ready to eat{" "}
            <span className="text-[#F7941D]">
              home cooked meals
            </span>

            <br />

            every single day?

          </h2>

          {/* Description */}

          <p className="mt-6 text-[#D8E5E0] text-base sm:text-lg lg:text-xl leading-8 lg:leading-9 max-w-3xl mx-auto">

            Join 12,200+ Chennai families. Find your perfect cook
            in under 2 hours. No lock-in. Cancel anytime.
            First booking assistance is free.

          </p>

          {/* Buttons */}

          <div className="mt-10 lg:mt-12 flex flex-col sm:flex-row justify-center gap-4 lg:gap-6">

            <Link
              to="/hire-cook"
              className="
                w-full
                sm:w-auto
                bg-[#F7941D]
                hover:bg-orange-600
                text-white
                text-center
                px-10
                py-4
                lg:py-5
                rounded-2xl
                font-semibold
                text-lg
                transition-all
                duration-300
              "
            >
              Find My Cook →
            </Link>

            <Link
              to="/become-cook"
              className="
                w-full
                sm:w-auto
                bg-[#2B6B61]
                hover:bg-[#35796F]
                text-white
                text-center
                px-10
                py-4
                lg:py-5
                rounded-2xl
                font-semibold
                text-lg
                transition-all
                duration-300
              "
            >
              Register as a Cook
            </Link>

          </div>

          {/* Bottom Badge */}

          <div className="mt-10 lg:mt-12 flex justify-center items-center gap-2 text-[#C8D8D2]">

            <ShieldCheck
              size={18}
              className="text-[#C8D8D2]"
            />

            <span className="text-sm sm:text-base lg:text-lg">
              Trusted across 38 Chennai localities
            </span>

          </div>

        </div>

      </div>

    </section>
  );
}