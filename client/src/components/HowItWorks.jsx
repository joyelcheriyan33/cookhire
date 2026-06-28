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
    desc: "Tell us your cooking needs, preferred cuisine, location, and schedule.",
  },
  {
    number: "02",
    icon: Users,
    title: "Get Matched",
    desc: "We'll connect you with verified cooks that best match your requirements.",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Confirm & Start",
    desc: "Choose your cook, confirm the booking, and enjoy delicious home-cooked meals.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#FAF8F3] py-28">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center">
          <p className="text-[#F58220] uppercase tracking-[3px] text-sm font-semibold">
            HOW IT WORKS
          </p>

          <h2
            className="text-[58px] leading-[68px] text-[#184D47] mt-3"
            style={{ fontFamily: "DM Serif Display" }}
          >
            Finding Your Perfect Cook
            <br />
            Is Easier Than Ever
          </h2>

          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            A simple three-step process to connect you with experienced,
            verified cooks for your home.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-20">

          {/* Dashed Line */}
          <div className="hidden lg:block absolute top-12 left-[18%] right-[18%] border-t-2 border-dashed border-[#D8D1C8]"></div>

          <div className="grid lg:grid-cols-3 gap-10 relative">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="text-center">

                  <p className="text-[#F58220] font-bold mb-4">
                    {step.number}
                  </p>

                  <div className="mx-auto w-24 h-24 rounded-full bg-white border border-[#E8E1D8] flex items-center justify-center shadow-sm">
                    <Icon size={34} className="text-[#184D47]" />
                  </div>

                  <h3 className="text-2xl font-bold mt-8 text-[#184D47]">
                    {step.title}
                  </h3>

                  <p className="text-gray-600 mt-4 leading-7 px-4">
                    {step.desc}
                  </p>

                </div>
              );
            })}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-5 mt-20">

          <Link
            to="/hire-cook"
            className="bg-[#F58220] hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold transition text-center shadow-md"
          >
            Find a Cook
          </Link>

          <Link
            to="/become-cook"
            className="border border-[#184D47] text-[#184D47] hover:bg-[#184D47] hover:text-white px-8 py-4 rounded-full font-semibold transition text-center"
          >
            Become a Cook
          </Link>

        </div>

      </div>
    </section>
  );
}