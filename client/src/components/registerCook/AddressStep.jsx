import { ChevronDown, MapPin } from "lucide-react";

export default function AddressStep({
  formData,
  setFormData,
}) {
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData({
          ...formData,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        alert("Location captured successfully.");
      },
      () => {
        alert("Unable to get your location.");
      }
    );
  };

  return (
    <div className="space-y-8">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* House No */}

        <div>

          <label className="block mb-2 font-medium text-[#2E2E2E]">
            House No. *
          </label>

          <input
            type="text"
            name="houseNo"
            value={formData.houseNo}
            onChange={handleChange}
            placeholder="2/220"
            className="w-full h-16 rounded-2xl border border-gray-300 px-6 text-lg outline-none focus:border-[#F7941D]"
          />

        </div>

        {/* Street */}

        <div>

          <label className="block mb-2 font-medium text-[#2E2E2E]">
            Street *
          </label>

          <input
            type="text"
            name="street"
            value={formData.street}
            onChange={handleChange}
            placeholder="Vivekananda Street"
            className="w-full h-16 rounded-2xl border border-gray-300 px-6 text-lg outline-none focus:border-[#F7941D]"
          />

        </div>

        {/* City */}

        <div>

          <label className="block mb-2 font-medium text-[#2E2E2E]">
            City *
          </label>

          <div className="relative">

            <select
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="appearance-none w-full h-16 rounded-2xl border border-gray-300 px-6 text-lg outline-none focus:border-[#F7941D]"
            >
              <option value="">Select City</option>
              <option>Medavakkam</option>
              <option>Tambaram</option>
              <option>Velachery</option>
              <option>Adyar</option>
            </select>

            <ChevronDown
              size={22}
              className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none"
            />

          </div>

        </div>

        {/* District */}

        <div>

          <label className="block mb-2 font-medium text-[#2E2E2E]">
            District *
          </label>

          <div className="relative">

            <select
              name="district"
              value={formData.district}
              onChange={handleChange}
              className="appearance-none w-full h-16 rounded-2xl border border-gray-300 px-6 text-lg outline-none focus:border-[#F7941D]"
            >
              <option value="">Select District</option>
              <option>Chennai</option>
            </select>

            <ChevronDown
              size={22}
              className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none"
            />

          </div>

        </div>

        {/* Pincode */}

        <div>

          <label className="block mb-2 font-medium text-[#2E2E2E]">
            Pincode *
          </label>

          <input
            type="text"
            name="pincode"
            value={formData.pincode}
            onChange={handleChange}
            placeholder="600001"
            className="w-full h-16 rounded-2xl border border-gray-300 px-6 text-lg outline-none focus:border-[#F7941D]"
          />

        </div>

        {/* GPS */}

        <div>

          <label className="block mb-2 font-medium text-[#2E2E2E]">
            Current Location
          </label>

          <button
            type="button"
            onClick={getCurrentLocation}
            className="w-full h-16 rounded-2xl bg-[#FFF1DD] hover:bg-[#FFE7C3] text-[#F7941D] font-semibold text-lg transition flex items-center justify-center gap-3"
          >
            <MapPin size={20} />
            Use Current GPS Location
          </button>

          {formData.latitude && (
            <p className="text-sm text-green-600 mt-2">
              ✓ GPS Location Captured
            </p>
          )}

        </div>

      </div>

    </div>
  );
}