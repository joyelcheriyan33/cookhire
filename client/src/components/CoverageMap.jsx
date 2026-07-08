const locations = [
  { area: "T. Nagar", cooks: 142 },
  { area: "Adyar", cooks: 118 },
  { area: "Anna Nagar", cooks: 205 },
  { area: "Velachery", cooks: 96 },
  { area: "OMR", cooks: 183 },

  { area: "Nungambakkam", cooks: 87 },
  { area: "Kilpauk", cooks: 74 },
  { area: "Porur", cooks: 112 },
  { area: "Tambaram", cooks: 89 },
  { area: "Perambur", cooks: 67 },

  { area: "Sholinganallur", cooks: 121 },
  { area: "Mylapore", cooks: 93 },
  { area: "Chromepet", cooks: 78 },
  { area: "Guindy", cooks: 65 },
  { area: "Besant Nagar", cooks: 84 },
];

export default function CoverageMap() {
  return (
    <section className="bg-[#FAF8F3] py-16 md:py-20 lg:py-28">

      <div className="max-w-[1550px] mx-auto px-5 sm:px-8">

        {/* Heading */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          <div className="text-center lg:text-left">

            <p className="uppercase tracking-[4px] text-[#F7941D] text-xs sm:text-sm font-bold">

              COVERAGE MAP

            </p>

            <h2
              className="mt-4 text-4xl sm:text-5xl lg:text-[58px] lg:leading-[64px] leading-tight text-[#184D47]"
              style={{ fontFamily: "DM Serif Display" }}
            >
              We Serve All
              <br />
              Major Chennai Localities
            </h2>

          </div>

          <div className="flex items-center justify-center lg:justify-end">

            <p className="text-base sm:text-lg lg:text-[28px] leading-8 lg:leading-[44px] text-[#2E2E2E] max-w-xl text-center lg:text-left">

              From OMR tech corridors to Anna Nagar avenues,
              every neighbourhood is covered by experienced
              and verified home cooks.

            </p>

          </div>

        </div>

        {/* Location Cards */}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-5 mt-12 lg:mt-16">

          {locations.map((item) => (

            <div
              key={item.area}
              className="
                bg-white
                border
                border-[#D9D9D9]
                rounded-2xl
                h-[95px]
                sm:h-[105px]
                lg:h-[110px]
                flex
                flex-col
                items-center
                justify-center
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-lg
              "
            >

              <h3 className="text-lg sm:text-2xl lg:text-[30px] font-bold text-[#151515] text-center">

                {item.area}

              </h3>

              <p className="mt-1 text-sm sm:text-base lg:text-[20px] text-[#666]">

                {item.cooks} Cooks

              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}