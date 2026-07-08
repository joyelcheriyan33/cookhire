import {
  ShieldCheck,
  BadgeCheck,
  CalendarClock,
  Wallet,
  Headphones,
  RefreshCw,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Cooks",
    description:
      "Every cook completes identity verification and profile review before joining CookHire.",
  },
  {
    icon: BadgeCheck,
    title: "Trusted Reviews",
    description:
      "Read genuine ratings and reviews from families and restaurants before hiring.",
  },
  {
    icon: CalendarClock,
    title: "Flexible Booking",
    description:
      "Book cooks for daily meals, special occasions, or one-time events with ease.",
  },
  {
    icon: Wallet,
    title: "Secure Payments",
    description:
      "Payments are protected until the service is successfully completed.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Our team is available anytime to help with hiring, payments, or booking issues.",
  },
  {
    icon: RefreshCw,
    title: "Quick Replacement",
    description:
      "Need another cook? We'll help you find a replacement as quickly as possible.",
  },
];

export default function WhyCookHire() {
  return (
    <section className="bg-[#0d5b4e] py-16 md:py-20 lg:py-24">

      <div className="max-w-7xl mx-auto px-5 sm:px-6">

        {/* Heading */}

        <div className="text-center lg:text-left">

          <p className="uppercase tracking-[4px] text-[#F7941D] text-xs sm:text-sm font-semibold">

            WHY COOKHIRE

          </p>

          <h2
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl text-white leading-tight"
            style={{ fontFamily: "DM Serif Display" }}
          >
            Cooking You Can Trust,
            <br />
            Every Single Day
          </h2>

          <p className="mt-6 text-[#D8E5E0] text-base sm:text-lg lg:text-xl max-w-3xl leading-8">

            Every cook on CookHire is verified, reviewed and carefully
            selected so you can enjoy delicious home-cooked meals
            without worrying about quality or safety.

          </p>

        </div>

        {/* Feature Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-12 lg:mt-16">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="
                  bg-white
                  rounded-[28px]
                  p-6
                  lg:p-8
                  shadow-md
                  hover:-translate-y-2
                  hover:shadow-xl
                  transition-all
                  duration-300
                "
              >

                <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-[#EDF5F2] flex items-center justify-center">

                  <Icon
                    size={28}
                    className="text-[#0d5b4e]"
                  />

                </div>

                <h3 className="mt-6 text-xl lg:text-2xl font-bold text-[#111827]">

                  {item.title}

                </h3>

                <p className="mt-4 text-gray-600 leading-8 text-[15px] lg:text-[17px]">

                  {item.description}

                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}