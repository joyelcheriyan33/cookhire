import {
  ClipboardList,
  Users,
  CreditCard,
  Home,
} from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "Tell us your Need",
    desc: "Share your cuisine preference, schedule, number of people and budget through our quick form.",
  },
  {
    icon: Users,
    title: "Browse Matched Cooks",
    desc: "We show verified cooks near your location with ratings, specialties and live availability.",
  },
  {
    icon: CreditCard,
    title: "Confirm & Pay Safely",
    desc: "Secure UPI or card payment. Your payment is released only after your cook arrives.",
  },
  {
    icon: Home,
    title: "Enjoy Home Cooking",
    desc: "Your cook arrives on time, prepares fresh meals and cleans your kitchen before leaving.",
  },
];

export default function FourSteps() {
  return (
    <section className="bg-[#1E665A] py-16 md:py-24 lg:py-28">

      <div className="max-w-[1600px] mx-auto px-5 sm:px-8">

        {/* Heading */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end mb-14 lg:mb-20">

          <div className="text-center lg:text-left">

            <p className="uppercase tracking-[3px] text-[#F7941D] font-semibold text-xs sm:text-sm">

              SIMPLE PROCESS

            </p>

            <h2
              className="mt-4 text-4xl sm:text-5xl lg:text-[64px] lg:leading-[74px] leading-tight text-white"
              style={{ fontFamily: "DM Serif Display" }}
            >
              Hire a Cook in
              <br />
              4 Easy Steps
            </h2>

          </div>

          <p className="text-[#D8E5E0] text-base sm:text-lg lg:text-2xl leading-8 lg:leading-10 max-w-xl lg:ml-auto text-center lg:text-left">

            No long-term contracts. No upfront deposits.
            Book a skilled cook for a day, a week or permanently.

          </p>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={index}
                className="
                  bg-white/12
                  backdrop-blur-md
                  border
                  border-white/15
                  rounded-[24px]
                  lg:rounded-[28px]
                  p-6
                  lg:p-8
                  hover:bg-white/20
                  transition-all
                  duration-300
                "
              >

                {/* Icon */}

                <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-white flex items-center justify-center">

                  <Icon
                    size={24}
                    className="text-[#1E665A]"
                  />

                </div>

                {/* Title */}

                <h3 className="mt-6 text-2xl lg:text-4xl font-bold text-white leading-tight">

                  {step.title}

                </h3>

                {/* Description */}

                <p className="mt-5 text-[#D8E5E0] text-base lg:text-lg leading-8">

                  {step.desc}

                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}