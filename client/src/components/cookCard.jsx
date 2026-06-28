import { Star, Clock } from "lucide-react";

function CookCard({ cook }) {
  return (
    <div className="bg-white rounded-3xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">

      <div className="relative">
        <img
          src={cook.image}
          alt={cook.name}
          className="w-full h-72 object-cover"
        />

        <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 flex items-center gap-1 shadow">
          <Star size={16} className="text-yellow-500 fill-yellow-500" />
          <span className="text-sm font-semibold">{cook.rating}</span>
        </div>
      </div>

      <div className="p-6">

        <h3 className="text-2xl font-semibold">
          {cook.name}
        </h3>

        <p className="text-orange-500 font-medium mt-2">
          {cook.cuisine}
        </p>

        <div className="flex items-center gap-2 mt-3 text-gray-500">
          <Clock size={18}/>
          {cook.experience}
        </div>

        <button className="mt-6 w-full bg-[#184D47] hover:bg-[#123d38] text-white py-3 rounded-full font-semibold">
          View Profile
        </button>

      </div>

    </div>
  );
}

export default CookCard;