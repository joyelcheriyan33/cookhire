import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="bg-[#184D47] pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-6 text-center">

        {/* Small Label */}
        <p className="uppercase tracking-[4px] text-[#C9D2CE] text-sm font-semibold">
          GET STARTED
        </p>

        {/* Heading */}
        <h2
          className="mt-5 text-5xl md:text-6xl leading-tight text-white"
          style={{ fontFamily: "DM Serif Display" }}
        >
          Ready to have{" "}
          <span className="text-[#F58220]">
            delicious food
          </span>
          <br />
          cooked at home?
        </h2>

        {/* Description */}
        <p className="mt-6 max-w-2xl mx-auto text-[#D7E1DD] text-lg leading-8">
          Join thousands of happy families who trust CookHire for
          delicious home-cooked meals prepared by verified professional
          cooks.
        </p>

        {/* Button */}
        <div className="mt-10">
          <Link
            to="/hire-cook"
            className="inline-flex items-center justify-center bg-[#F58220] hover:bg-orange-600 transition duration-300 text-white font-semibold px-8 py-4 rounded-full shadow-lg"
          >
            Hire a Cook Now
          </Link>
        </div>

      </div>
    </section>
  );
}