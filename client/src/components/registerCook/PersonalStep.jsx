import { useRef } from "react";
import { Camera, CalendarDays, ChevronDown } from "lucide-react";

export default function PersonalStep({
  formData,
  setFormData,
}) {
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setFormData({
      ...formData,
      profilePhoto: file,
    });
  };

  return (
    <div className="space-y-6">

      {/* Upload Photo */}

      <div className="flex justify-center">

        <div className="text-center">

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handlePhotoChange}
          />

          <div
            onClick={() => fileInputRef.current.click()}
            className="
              w-32
              h-32
              md:w-36
              md:h-36
              rounded-full
              border-2
              border-dashed
              border-gray-300
              bg-white
              flex
              items-center
              justify-center
              overflow-hidden
              cursor-pointer
              hover:border-[#F7941D]
              transition
            "
          >
            {formData.profilePhoto ? (
              <img
                src={URL.createObjectURL(formData.profilePhoto)}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <Camera
                size={42}
                className="text-gray-400"
              />
            )}
          </div>

          <h3 className="mt-4 text-xl font-semibold">
            Upload Photo
          </h3>

          <p className="text-gray-500 text-sm mt-1">
            Click the circle to upload your photo
          </p>

        </div>

      </div>

      {/* Form */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Full Name */}

        <div>

          <label className="block mb-2 font-medium">
            Full Name *
          </label>

          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Vinith Babu"
            className="w-full h-14 rounded-2xl border border-gray-300 px-5 outline-none focus:border-[#F7941D]"
          />

        </div>

        {/* Mobile */}

        <div>

          <label className="block mb-2 font-medium">
            Mobile Number *
          </label>

          <input
            type="text"
            name="mobileNumber"
            value={formData.mobileNumber}
            onChange={handleChange}
            placeholder="+91 98763 67382"
            className="w-full h-14 rounded-2xl border border-gray-300 px-5 outline-none focus:border-[#F7941D]"
          />

        </div>

        {/* Gender */}

        <div>

          <label className="block mb-2 font-medium">
            Gender *
          </label>

          <div className="relative">

            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="appearance-none w-full h-14 rounded-2xl border border-gray-300 px-5 outline-none focus:border-[#F7941D]"
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>

            <ChevronDown
              size={18}
              className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none"
            />

          </div>

        </div>

        {/* DOB */}

        <div>

          <label className="block mb-2 font-medium">
            Date of Birth *
          </label>

          <div className="relative">

            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className="w-full h-14 rounded-2xl border border-gray-300 px-5 outline-none focus:border-[#F7941D]"
            />

            <CalendarDays
              size={18}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
            />

          </div>

        </div>

      </div>

    </div>
  );
}