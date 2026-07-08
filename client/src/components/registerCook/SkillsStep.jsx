const cuisines = [
  "South Indian",
  "North Indian",
  "Chettinad",
  "Continental",
  "Chinese",
  "Healthy Meals",
  "Jain",
  "Mughlai",
  "Bengali",
  "Other",
];

const foodPreference = [
  "Vegetarian",
  "Non-Vegetarian",
  "Both",
];

const serviceTypes = [
  "Home Cooking",
  "Event Cooking",
  "Wedding Catering",
  "Live-in Cook",
];

function Chip({
  label,
  field,
  formData,
  setFormData,
}) {
  const selected = formData[field].includes(label);

  const toggle = () => {
    let updated = [];

    if (selected) {
      updated = formData[field].filter(
        (item) => item !== label
      );
    } else {
      updated = [...formData[field], label];
    }

    setFormData({
      ...formData,
      [field]: updated,
    });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`
        px-5
        h-12
        rounded-xl
        border
        transition
        flex
        items-center
        gap-2

        ${
          selected
            ? "bg-[#F7941D] text-white border-[#F7941D]"
            : "bg-white border-gray-300 hover:border-[#F7941D]"
        }
      `}
    >
      <div
        className={`w-4 h-4 rounded border ${
          selected
            ? "bg-white border-white"
            : "border-gray-400"
        }`}
      />

      {label}
    </button>
  );
}

export default function SkillsStep({
  formData,
  setFormData,
}) {
  const handleChange = (e) => {
    setFormData({
      ...formData,
      experience: e.target.value,
    });
  };

  return (
    <div className="space-y-8">

      {/* Cuisine */}

      <div>

        <label className="block mb-4 text-lg font-medium">
          Select all cuisines you can cook well
        </label>

        <div className="flex flex-wrap gap-3">

          {cuisines.map((item) => (
            <Chip
              key={item}
              label={item}
              field="cuisines"
              formData={formData}
              setFormData={setFormData}
            />
          ))}

        </div>

      </div>

      {/* Experience */}

      <div>

        <label className="block mb-3 text-lg font-medium">
          Years of Experience *
        </label>

        <input
  type="text"
  name="experience"
  value={formData.experience}
  onChange={handleChange}
  placeholder="10+"
  className="w-full h-16 rounded-2xl border border-gray-300 px-6 text-lg outline-none focus:border-[#F7941D]"
/>

      </div>

      {/* Food Preference */}

      <div>

        <label className="block mb-4 text-lg font-medium">
          Food Preferences — Can Cook
        </label>

        <div className="flex flex-wrap gap-3">

          {foodPreference.map((item) => (
            <Chip
              key={item}
              label={item}
              field="foodPreference"
              formData={formData}
              setFormData={setFormData}
            />
          ))}

        </div>

      </div>

      {/* Service Types */}

      <div>

        <label className="block mb-4 text-lg font-medium">
          Service Type Offered
        </label>

        <div className="flex flex-wrap gap-3">

          {serviceTypes.map((item) => (
            <Chip
              key={item}
              label={item}
              field="serviceTypes"
              formData={formData}
              setFormData={setFormData}
            />
          ))}

        </div>

      </div>

    </div>
  );
}