import { useState } from "react";
import { X, ChevronDown } from "lucide-react";
import api from "../utils/api";

export default function FindCookModal({
  open,
  onClose,
  onSuccess,
}) {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    email: "",
    location: "Tambaram",
    foodPreference: "Non-veg",
    mealsRequired: "Breakfast",
    preferredGender: "No Preference",
    familySize: "6+",
    additionalRequirement: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      await api.post("/inquiry", formData);

      setLoading(false);

      onClose();
      onSuccess();
    } catch (error) {
      console.error(error);

      setLoading(false);

      alert("Failed to submit inquiry.");
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">

      <div className="relative bg-[#F8F7F2] rounded-[28px] w-full max-w-6xl max-h-[92vh] overflow-hidden shadow-2xl">

        {/* Header */}

        <div className="bg-[#1E665A] px-6 md:px-8 py-5 flex items-start justify-between">

          <div>

            <h2 className="text-white text-2xl md:text-5xl font-bold">
              Find My Perfect Cook
            </h2>

            <p className="text-[#D5E4DF] text-sm md:text-lg mt-1">
              Tell us what you need we'll match you within 2 hours
            </p>

          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-white flex items-center justify-center text-white hover:bg-white hover:text-[#1E665A] transition"
          >
            <X size={22} />
          </button>

        </div>

        {/* Body */}

        <div className="overflow-y-auto max-h-[calc(92vh-110px)] p-5 md:p-8">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Full Name */}

            <div>

              <label className="text-sm font-medium">
                Full Name *
              </label>

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Vinith Babu"
                className="mt-2 w-full h-14 rounded-2xl border border-gray-300 px-5 outline-none focus:border-[#F7941D]"
              />

            </div>

            {/* Location */}

            <div>

              <label className="text-sm font-medium">
                Location *
              </label>

              <div className="relative mt-2">

                <select
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="appearance-none w-full h-14 rounded-2xl border border-gray-300 px-5 outline-none focus:border-[#F7941D]"
                >

                  <option>Tambaram</option>
                  <option>Adyar</option>
                  <option>T Nagar</option>

                </select>

                <ChevronDown
                  size={18}
                  className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none"
                />

              </div>

            </div>

            {/* Mobile */}

            <div>

              <label className="text-sm font-medium">
                Mobile Number *
              </label>

              <input
                type="text"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                placeholder="+91 9876543210"
                className="mt-2 w-full h-14 rounded-2xl border border-gray-300 px-5 outline-none focus:border-[#F7941D]"
              />

            </div>

            {/* Email */}

            <div>

              <label className="text-sm font-medium">
                Email Address (Optional)
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@gmail.com"
                className="mt-2 w-full h-14 rounded-2xl border border-gray-300 px-5 outline-none focus:border-[#F7941D]"
              />

            </div>

            {/* Food Preference */}

            <div>

              <label className="text-sm font-medium">
                Food Preference *
              </label>

              <select
                name="foodPreference"
                value={formData.foodPreference}
                onChange={handleChange}
                className="mt-2 appearance-none w-full h-14 rounded-2xl border border-gray-300 px-5 outline-none"
              >

                <option>Non-veg</option>
                <option>Veg</option>

              </select>

            </div>

            {/* Meals */}

            <div>

              <label className="text-sm font-medium">
                Meals Required *
              </label>

              <select
                name="mealsRequired"
                value={formData.mealsRequired}
                onChange={handleChange}
                className="mt-2 appearance-none w-full h-14 rounded-2xl border border-gray-300 px-5 outline-none"
              >

                <option>Breakfast</option>
                <option>Lunch</option>
                <option>Dinner</option>

              </select>

            </div>

            {/* Preferred Gender */}

            <div>

              <label className="text-sm font-medium">
                Preferred Gender *
              </label>

              <select
                name="preferredGender"
                value={formData.preferredGender}
                onChange={handleChange}
                className="mt-2 appearance-none w-full h-14 rounded-2xl border border-gray-300 px-5 outline-none"
              >

                <option>No Preference</option>
                <option>Male</option>
                <option>Female</option>

              </select>

            </div>

            {/* Family Size */}

            <div>

              <label className="text-sm font-medium">
                Family Size *
              </label>

              <select
                name="familySize"
                value={formData.familySize}
                onChange={handleChange}
                className="mt-2 appearance-none w-full h-14 rounded-2xl border border-gray-300 px-5 outline-none"
              >

                <option>6+</option>
                <option>4</option>
                <option>2</option>

              </select>

            </div>
{/* part2 */}
                      </div>

          {/* Textarea */}

          <div className="mt-6">

            <label className="text-sm font-medium">
              Additional Requirements
            </label>

            <textarea
              name="additionalRequirement"
              value={formData.additionalRequirement}
              onChange={handleChange}
              rows={5}
              placeholder="Write here..."
              className="mt-2 w-full rounded-2xl border border-gray-300 p-5 resize-none outline-none focus:border-[#F7941D]"
            />

          </div>

          {/* Button */}

          <div className="mt-8 flex justify-end">

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="
                w-full
                md:w-auto
                bg-[#1E665A]
                hover:bg-[#184D47]
                disabled:opacity-60
                disabled:cursor-not-allowed
                text-white
                px-10
                py-4
                rounded-2xl
                font-semibold
                text-lg
                transition
              "
            >
              {loading ? "Submitting..." : "Find a Cook"}
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}