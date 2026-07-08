import { Link } from "react-router-dom";

const stats = [
  {
    number: "4,800+",
    title: "Verified Home Cooks",
  },
  {
    number: "38",
    title: "Chennai Localities",
  },
  {
    number: "12,200+",
    title: "Happy Families",
  },
  {
    number: "98%",
    title: "Success Rate",
  },
  {
    number: "35+",
    title: "Cuisine Types",
  },
];

export default function StatsSection() {
  return (
    <section className="bg-[#1C5B51] py-16 md:py-20 lg:py-28">
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8">

        {/* Heading */}

        <p className="uppercase tracking-[4px] lg:tracking-[5px] text-[#F7941D] font-semibold text-xs sm:text-sm text-center">
          LIVE ON PLATFORM
        </p>

        <h2
          className="mt-5 text-4xl sm:text-5xl lg:text-[62px] lg:leading-[72px] leading-tight text-white text-center"
          style={{ fontFamily: "DM Serif Display" }}
        >
          Chennai's Most Active
          <br />
          Home Cook Network
        </h2>

        <p className="mt-6 text-[#C7D7D2] text-base sm:text-lg lg:text-xl leading-8 lg:leading-10 text-center max-w-4xl mx-auto">
          Every day hundreds of families connect with trusted,
          verified home cooks through CookHire.
        </p>

        {/* Statistics */}

        <div className="mt-14 lg:mt-24 grid grid-cols-2 lg:grid-cols-5 border-y border-[#3C7B71]">

          {stats.map((item, index) => (
            <div
              key={index}
              className="
                py-8
                lg:py-14
                text-center
                border-[#3C7B71]
                border-b
                lg:border-b-0
                lg:border-r
                last:border-r-0
                even:lg:border-r
              "
            >
              <h2 className="text-4xl sm:text-5xl lg:text-[62px] font-bold text-white">
                {item.number}
              </h2>

              <p className="mt-3 text-sm sm:text-base lg:text-lg text-[#C7D7D2]">
                {item.title}
              </p>
            </div>
          ))}

        </div>

        {/* Buttons */}

        <div className="mt-12 lg:mt-20 flex flex-col sm:flex-row justify-center gap-5 lg:gap-8">

          <Link
            to="/hire-cook"
            className="
              w-full
              sm:w-auto
              bg-[#F7941D]
              hover:bg-[#E67F00]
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
              shadow-lg
            "
          >
            Hire a Cook
          </Link>

          <Link
            to="/become-cook"
            className="
              w-full
              sm:w-auto
              border
              border-white
              text-white
              text-center
              hover:bg-white
              hover:text-[#1C5B51]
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
            Become a Cook
          </Link>

        </div>

      </div>
    </section>
  );
}