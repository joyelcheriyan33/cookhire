import {
  ShieldCheck,
  BadgeCheck,
  Clock3,
  RefreshCcw,
  CircleDollarSign,
} from "lucide-react";

const cuisines = [
  "Cuisine",
  "Continental",
  "Chinese",
  "South Indian",
  "North Indian",
  "Bengali",
  "Mughlai",
  "Gujarati",
];

const features = [
  {
    icon: ShieldCheck,
    text: "Police Verified Cooks",
  },
  {
    icon: BadgeCheck,
    text: "Aadhaar & Document Check",
  },
  {
    icon: Clock3,
    text: "Book in Under 2 Hours",
  },
  {
    icon: RefreshCcw,
    text: "Free Replacement Guarantee",
  },
  {
    icon: CircleDollarSign,
    text: "No Hidden Charges",
  },
];

export default function Cuisine() {
  return (
    <section>
      {/* Cuisine Bar */}

      <div className="bg-[#1C5C52]">

        <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row">

          {/* Orange Title */}

          <div className="bg-[#F7941D] text-white font-bold text-2xl lg:text-4xl px-8 lg:px-16 py-6 lg:py-8 text-center lg:min-w-[300px]">

            Cuisines

          </div>

          {/* Cuisine List */}

          <div
            className="
            flex
            overflow-x-auto
            lg:overflow-visible
            whitespace-nowrap
            scrollbar-hide
            flex-1
            px-4
            lg:px-0
            lg:justify-around
            items-center
            gap-8
            py-5
            "
          >
            {cuisines.map((item, index) => (
              <span
                key={index}
                className="
                text-white
                text-base
                lg:text-xl
                cursor-pointer
                hover:text-[#F7941D]
                transition
                flex-shrink-0
                "
              >
                {item}
              </span>
            ))}
          </div>

        </div>

      </div>

      {/* Trust Bar */}

      <div className="bg-white border-b border-gray-200">

        <div
          className="
          max-w-[1600px]
          mx-auto
          px-6
          py-6
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-5
          gap-5
          "
        >
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="flex items-center gap-3 text-[15px] lg:text-[17px] font-medium text-gray-800"
              >
                <Icon
                  size={18}
                  className="text-[#184D47] flex-shrink-0"
                />

                <span>{item.text}</span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}