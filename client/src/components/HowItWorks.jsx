import { Link } from "react-router-dom";
import {
  ClipboardList,
  Users,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Share Requirement",
    desc: "Tell us your cooking needs, preferred cuisine, location and schedule.",
  },
  {
    number: "02",
    icon: Users,
    title: "Get Matched",
    desc: "We connect you with verified cooks that perfectly fit your requirements.",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Confirm & Enjoy",
    desc: "Choose your cook and enjoy fresh, hygienic and delicious home-cooked meals.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#FAF8F3] py-20 md:py-28">

      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}

        <div className="text-center">

          <span className="text-[#F58220] uppercase tracking-[4px] font-semibold text-sm">
            HOW IT WORKS
          </span>

          <h2
            className="mt-4 text-4xl md:text-5xl lg:text-6xl text-[#184D47] leading-tight"
            style={{ fontFamily: "DM Serif Display" }}
          >
            Hire Your Perfect Cook
            <br />
            In Just 3 Steps
          </h2>

          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
            Finding experienced and trusted home cooks has never been easier.
          </p>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="
                  bg-white
                  rounded-3xl
                  p-8
                  shadow-lg
                  hover:shadow-2xl
                  hover:-translate-y-2
                  transition
                  duration-300
                  text-center
                "
              >

                <div className="flex justify-between items-center">

                  <span className="text-[#F58220] text-3xl font-bold">
                    {step.number}
                  </span>

                  <div className="w-16 h-16 rounded-2xl bg-[#184D47] flex items-center justify-center">

                    <Icon
                      className="text-white"
                      size={28}
                    />

                  </div>

                </div>

                <h3 className="mt-8 text-2xl font-bold text-[#184D47]">
                  {step.title}
                </h3>

                <p className="mt-4 text-gray-600 leading-7">
                  {step.desc}
                </p>

              </div>
            );
          })}

        </div>

        {/* Buttons */}

        <div className="flex flex-col sm:flex-row justify-center gap-5 mt-16">

          <Link
            to="/hire-cook"
            className="
              bg-[#F58220]
              hover:bg-orange-600
              text-white
              py-4
              px-10
              rounded-full
              font-semibold
              text-center
              transition
            "
          >
            Find a Cook
          </Link>

          <Link
            to="/become-cook"
            className="
              border-2
              border-[#184D47]
              text-[#184D47]
              hover:bg-[#184D47]
              hover:text-white
              py-4
              px-10
              rounded-full
              font-semibold
              text-center
              transition
            "
          >
            Become a Cook
          </Link>

        </div>

      </div>

    </section>
  );
}