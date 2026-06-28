const cuisines = [
  "South Indian",
  "North Indian",
  "Chinese",
  "Italian",
  "Continental",
  "Desserts",
  "BBQ",
  "Healthy Meals",
];

function Cuisine() {
  return (
    <section className="bg-[#184D47] py-5 mt-16">
      <div className="max-w-7xl mx-auto overflow-hidden">
        <div className="flex flex-wrap justify-center gap-8 text-white font-medium">
          {cuisines.map((item, index) => (
            <span
              key={index}
              className="hover:text-[#F58220] transition cursor-pointer"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Cuisine;