import { Star, Clock } from "lucide-react";

function CookCard({ cook }) {
  return (
    <div
      className="
        bg-white
        rounded-3xl
        overflow-hidden
        shadow-lg
        hover:shadow-2xl
        hover:-translate-y-2
        transition
        duration-300
      "
    >
      {/* Image */}

      <div className="relative overflow-hidden">

        <img
          src={cook.image}
          alt={cook.name}
          className="
            w-full
            h-64
            md:h-72
            object-cover
            hover:scale-105
            transition
            duration-500
          "
        />

        <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-2 flex items-center gap-2 shadow-lg">

          <Star
            size={16}
            className="fill-yellow-400 text-yellow-400"
          />

          <span className="font-semibold text-sm">
            {cook.rating}
          </span>

        </div>

      </div>

      {/* Content */}

      <div className="p-6">

        <h3 className="text-2xl font-bold text-[#184D47]">

          {cook.name}

        </h3>

        <p className="mt-2 text-[#F58220] font-semibold">

          {cook.cuisine}

        </p>

        <div className="flex items-center gap-2 mt-4 text-gray-500">

          <Clock size={18} />

          <span>{cook.experience}</span>

        </div>

        <button
          className="
            w-full
            mt-7
            bg-[#184D47]
            hover:bg-[#F58220]
            transition
            text-white
            py-4
            rounded-2xl
            font-semibold
          "
        >
          View Profile
        </button>

      </div>
    </div>
  );
}

export default CookCard;