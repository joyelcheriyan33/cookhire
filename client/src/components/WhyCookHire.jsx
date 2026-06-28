import {
  ShieldCheck,
  Star,
  Clock3,
  BadgeDollarSign,
  Hourglass,
  RefreshCw,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Police Verified Cooks",
    desc: "Every cook on our platform goes through background checks, document verification, and a cooking trial before listing.",
  },
  {
    icon: Star,
    title: "Rated & Reviewed",
    desc: "Real reviews from real households. See ratings, photos, and detailed feedback before you hire.",
  },
  {
    icon: Clock3,
    title: "Flexible Scheduling",
    desc: "Daily, weekly, or one-time. Morning tiffin, lunch, dinner, or full-day event catering your choice.",
  },
  {
    icon: BadgeDollarSign,
    title: "Secure Payments",
    desc: "Pay only after the cook confirms. Full refund if they don't show. Zero hidden charges.",
  },
  {
    icon: Hourglass,
    title: "24/7 Support",
    desc: "Real humans available round the clock to resolve any issue quickly. Not bots, not forms.",
  },
  {
    icon: RefreshCw,
    title: "Free Replacement",
    desc: "Cook unavailable last minute? We send a replacement within 2 hours at no extra cost.",
  },
];

export default function WhyCookHire() {
  return (
    <section className="bg-[#FAF8F3] py-28">

      <div className="max-w-7xl mx-auto px-6">

        <p className="text-[#F58220] uppercase tracking-wider font-semibold text-sm">
          Why CookHire
        </p>

        <h2
          className="text-[58px] leading-[66px] text-[#184D47] mt-2"
          style={{ fontFamily: "DM Serif Display" }}
        >
          Cooking You Can Trust,
          <br />
          Every Single Day
        </h2>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-16">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-white border border-[#E8E1D8] rounded-[26px] p-8 hover:border-[#184D47] transition"
              >
                {/* Icon */}

                <div className="w-14 h-14 rounded-xl bg-[#EEF2EE] flex items-center justify-center">

                  <Icon
                    size={24}
                    className="text-[#184D47]"
                  />

                </div>

                {/* Title */}

                <h3 className="text-[30px] font-bold mt-8">

                  {item.title}

                </h3>

                {/* Description */}

                <p className="text-gray-600 leading-8 mt-5">

                  {item.desc}

                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}