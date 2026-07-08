import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sridharan Raman",
    location: "T. Nagar, Chennai",
    cook: "Cook: Priya Mehta",
    review:
      "Priya amma is simply amazing. She arrives at 6 AM sharp, prepares idli, sambar, and kozhambhu exactly how my mother used to make. My kids absolutely love her cooking.",
    image: "/images/testimonials/user1.jpg",
  },
  {
    id: 2,
    name: "Kavitha Prasad",
    location: "T. Nagar, Chennai",
    cook: "Cook: Priya Mehta",
    review:
      "We hired Viji for our daughter's 1st birthday for 80 guests. The Chettinad spread was extraordinary. Everyone asked for the cook's contact! She managed setup and cleanup too.",
    image: "/images/testimonials/user2.jpg",
  },
  {
    id: 3,
    name: "Murugesan Natarajan",
    location: "T. Nagar, Chennai",
    cook: "Cook: Priya Mehta",
    review:
      "As a diabetic patient I needed someone who understood low-glycemic cooking. Anita knows exactly what she's doing, even plans the weekly menu and handles groceries. My sugar levels improved.",
    image: "/images/testimonials/user3.jpg",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#0d5b4e] py-16 md:py-20 lg:py-24">

      <div className="max-w-7xl mx-auto px-5 sm:px-6">

        {/* Heading */}

        <div className="text-center lg:text-left">

          <p className="uppercase tracking-[4px] text-[#F7941D] text-xs sm:text-sm font-semibold">

            WHAT CHENNAI FAMILIES SAY

          </p>

          <h2
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl text-white leading-tight"
            style={{ fontFamily: "DM Serif Display" }}
          >
            12,200+ Families Can't Be Wrong
          </h2>

          <p className="mt-5 text-[#D8E5E0] text-base sm:text-lg lg:text-xl leading-8 max-w-3xl mx-auto lg:mx-0">
            Families across Chennai trust CookHire to connect them with
            experienced home cooks for everyday meals and special occasions.
          </p>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-12 lg:mt-16">

          {testimonials.map((item) => (

            <div
              key={item.id}
              className="
                bg-white/10
                backdrop-blur-md
                border
                border-white/10
                rounded-[28px]
                p-6
                lg:p-8
                text-white
                transition-all
                duration-300
                hover:bg-white/15
              "
            >

              {/* Stars */}

              <div className="flex gap-1">

                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    fill="#F7941D"
                    stroke="#F7941D"
                  />
                ))}

              </div>

              {/* Review */}

              <p className="mt-6 text-[#F2F2F2] text-[15px] lg:text-[17px] leading-8 min-h-[160px]">

                "{item.review}"

              </p>

              {/* User */}

              <div className="flex items-center gap-4 mt-8">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 lg:w-14 lg:h-14 rounded-full object-cover"
                />

                <div>

                  <h3 className="text-lg font-semibold">

                    {item.name}

                  </h3>

                  <div className="flex flex-col lg:flex-row lg:items-center lg:gap-2 mt-1">

                    <span className="text-[#D5D5D5] text-sm">

                      {item.location}

                    </span>

                    <span className="text-[#F7941D] text-sm">

                      {item.cook}

                    </span>

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}