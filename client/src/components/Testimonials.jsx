import testimonials from "../data/testimonials";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="bg-[#FAF8F3] py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <p className="uppercase text-[#F58220] font-semibold tracking-widest text-sm">
          Testimonials
        </p>

        <h2
          className="text-[58px] text-[#184D47] mt-2"
          style={{ fontFamily: "DM Serif Display" }}
        >
          What Customers Say
        </h2>

        {/* Cards */}

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mt-16">

          {testimonials.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-[26px] overflow-hidden border border-[#E9E1D7] hover:shadow-xl transition"
            >

              {/* Food Image */}

              <img
                src={item.image}
                alt=""
                className="w-full h-48 object-cover"
              />

              <div className="p-6">

                <Quote
                  size={18}
                  fill="black"
                  className="mb-3"
                />

                <p className="text-gray-700 leading-8 min-h-[130px]">

                  {item.review}

                </p>

                {/* User */}

                <div className="flex items-center gap-3 mt-8">

                  <img
                    src={item.avatar}
                    alt=""
                    className="w-12 h-12 rounded-full object-cover"
                  />

                  <div>

                    <h3 className="font-bold text-lg">

                      {item.name}

                    </h3>

                    <div className="flex items-center gap-1 mt-1">

                      {[1,2,3,4,5].map((s)=>(

                        <Star
                          key={s}
                          size={13}
                          className="fill-[#F58220] text-[#F58220]"
                        />

                      ))}

                      <span className="text-xs text-gray-500 ml-2">

                        {item.location}

                      </span>

                    </div>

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