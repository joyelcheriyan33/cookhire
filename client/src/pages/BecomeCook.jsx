import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function BecomeCook() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    experience: "",
    specialization: "",
    workType: "",
    expectedSalary: "",
  });

  const [profilePhoto, setProfilePhoto] = useState(null);
  const [idProof, setIdProof] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
      });

      if (profilePhoto) {
        formData.append("profilePhoto", profilePhoto);
      }

      if (idProof) {
        formData.append("idProof", idProof);
      }

      const response = await axios.post(
        "https://cookhire-backend.onrender.com/api/cooks",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success(response.data.message);

      setForm({
        fullName: "",
        phone: "",
        email: "",
        address: "",
        experience: "",
        specialization: "",
        workType: "",
        expectedSalary: "",
      });

      setProfilePhoto(null);
      setIdProof(null);
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message || "Registration failed"
      );
    }
  };

  return (
    <section className="min-h-screen bg-[#FAF8F3] py-20">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-10">

        <div className="text-center mb-12">
          <p className="uppercase tracking-[3px] text-[#F58220] text-sm font-semibold">
            Join CookHire
          </p>

          <h1
            className="text-5xl text-[#184D47] mt-3"
            style={{ fontFamily: "DM Serif Display" }}
          >
            Become a Professional Cook
          </h1>

          <p className="text-gray-500 mt-4">
            Register yourself and start receiving verified cooking jobs.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={form.fullName}
            onChange={handleChange}
            className="border rounded-xl p-4"
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            className="border rounded-xl p-4"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            className="border rounded-xl p-4"
            required
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
            className="border rounded-xl p-4"
            required
          />

          <input
            type="number"
            name="experience"
            placeholder="Years of Experience"
            value={form.experience}
            onChange={handleChange}
            className="border rounded-xl p-4"
            required
          />

          <input
            type="text"
            name="specialization"
            placeholder="Cuisine Specialization"
            value={form.specialization}
            onChange={handleChange}
            className="border rounded-xl p-4"
            required
          />

          <select
            name="workType"
            value={form.workType}
            onChange={handleChange}
            className="border rounded-xl p-4"
            required
          >
            <option value="">Select Work Type</option>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Event Cook">Event Cook</option>
          </select>

          <input
            type="number"
            name="expectedSalary"
            placeholder="Expected Monthly Salary"
            value={form.expectedSalary}
            onChange={handleChange}
            className="border rounded-xl p-4"
            required
          />

          <div className="md:col-span-2">
            <label className="block mb-2 font-semibold">
              Profile Photo
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setProfilePhoto(e.target.files[0])}
              className="w-full border rounded-xl p-3"
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="block mb-2 font-semibold">
              ID Proof
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setIdProof(e.target.files[0])}
              className="w-full border rounded-xl p-3"
              required
            />
          </div>

          <button
            type="submit"
            className="md:col-span-2 bg-[#F58220] hover:bg-orange-600 text-white py-4 rounded-xl font-semibold transition"
          >
            Register as Cook
          </button>

        </form>

      </div>
    </section>
  );
}