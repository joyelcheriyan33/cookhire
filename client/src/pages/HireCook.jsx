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
      console.error("Submission Error:", error);

      if (error.response) {
        alert(error.response.data.message);
      } else {
        toast.error("Unable to connect to the server.");
      }
    }
  };

  return (
    <section className="min-h-screen bg-[#FAF8F3] py-20">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg p-10">

        <p className="text-[#F58220] uppercase tracking-widest text-sm font-semibold">
          Hire a Cook
        </p>

        <h1
          className="text-5xl text-[#184D47] mt-3"
          style={{ fontFamily: "DM Serif Display" }}
        >
          Tell Us Your Requirement
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-2 gap-6 mt-10"
        >
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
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
            name="location"
            placeholder="Location"
            value={form.location}
            onChange={handleChange}
            className="border rounded-xl p-4"
            required
          />

          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            className="border rounded-xl p-4 md:col-span-2"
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
            className="border rounded-xl p-4 md:col-span-2"
            required
          />

          <textarea
            name="notes"
            rows="5"
            placeholder="Additional Notes"
            value={form.notes}
            onChange={handleChange}
            className="border rounded-xl p-4 md:col-span-2"
          />

          <button
            type="submit"
            className="md:col-span-2 bg-[#F58220] hover:bg-orange-600 text-white py-4 rounded-xl font-semibold transition"
          >
            Submit Inquiry
          </button>
        </form>

      </div>
    </section>
  );
}