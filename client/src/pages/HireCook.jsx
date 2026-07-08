import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function HireCook() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    service: "",
    date: "",
    notes: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "https://cookhire-backend.onrender.com/api/inquiries",
        form
      );

      toast.success("Inquiry submitted successfully!");

      console.log("Saved Inquiry:", response.data);

      setForm({
        name: "",
        phone: "",
        email: "",
        location: "",
        service: "",
        date: "",
        notes: "",
      });
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Unable to submit inquiry."
      );
    }
  };

  return (
    <section className="min-h-screen bg-[#FAF8F3] py-12 md:py-20">

      <div className="max-w-5xl mx-auto px-5">

        <div className="bg-white rounded-[35px] shadow-2xl p-6 md:p-10 lg:p-14">

          {/* Heading */}

          <div className="text-center">

            {/* <Link
  to="/hire-cook"
  className="bg-[#F58220] ..."
>
  Hire a Cook
</Link> */}

            <h1
              className="mt-4 text-4xl md:text-5xl lg:text-6xl text-[#184D47]"
              style={{ fontFamily: "DM Serif Display" }}
            >
              Tell Us Your Requirement
            </h1>

            <p className="mt-5 text-gray-600 max-w-2xl mx-auto">
              Fill out the form below and we'll connect you with a verified cook that matches your requirements.
            </p>

          </div>

          {/* Form */}

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12"
          >

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              className="border rounded-2xl p-4 outline-none focus:ring-2 focus:ring-[#F58220]"
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              className="border rounded-2xl p-4 outline-none focus:ring-2 focus:ring-[#F58220]"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              className="border rounded-2xl p-4 outline-none focus:ring-2 focus:ring-[#F58220]"
              required
            />

            <input
              type="text"
              name="location"
              placeholder="Location"
              value={form.location}
              onChange={handleChange}
              className="border rounded-2xl p-4 outline-none focus:ring-2 focus:ring-[#F58220]"
              required
            />

            <select
              name="service"
              value={form.service}
              onChange={handleChange}
              className="border rounded-2xl p-4 md:col-span-2 outline-none focus:ring-2 focus:ring-[#F58220]"
              required
            >
              <option value="">Select Service</option>
              <option value="Home Cooking">Home Cooking</option>
              <option value="Part-Time Cook">Part-Time Cook</option>
              <option value="Full-Time Cook">Full-Time Cook</option>
              <option value="Event Cook">Event Cook</option>
            </select>

            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="border rounded-2xl p-4 md:col-span-2 outline-none focus:ring-2 focus:ring-[#F58220]"
              required
            />

            <textarea
              rows="5"
              name="notes"
              placeholder="Additional Notes"
              value={form.notes}
              onChange={handleChange}
              className="border rounded-2xl p-4 md:col-span-2 outline-none focus:ring-2 focus:ring-[#F58220]"
            />

            <button
              type="submit"
              className="md:col-span-2 bg-[#F58220] hover:bg-orange-600 transition text-white py-4 rounded-2xl font-semibold text-lg shadow-lg"
            >
              Submit Inquiry
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}