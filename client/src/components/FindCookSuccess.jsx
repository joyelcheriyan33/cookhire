import { CheckCircle2, X } from "lucide-react";

export default function FindCookSuccess({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">

      <div className="bg-[#F8F7F2] rounded-[28px] w-full max-w-lg p-8 md:p-10 relative text-center">

        {/* Close */}

        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
        >
          <X size={20} />
        </button>

        {/* Success Icon */}

        <div className="flex justify-center">

          <CheckCircle2
            size={90}
            className="text-[#1E665A]"
            strokeWidth={1.6}
          />

        </div>

        {/* Heading */}

        <h2
          className="mt-8 text-4xl text-[#1E665A]"
          style={{ fontFamily: "DM Serif Display" }}
        >
          We're Finding Your
          <br />
          Perfect Cook!
        </h2>

        {/* Description */}

        <p className="mt-6 text-gray-600 leading-8">
          Thank you for submitting your request.
          <br />
          Our team will match you with verified cooks
          and contact you within 2 hours.
        </p>

        {/* Button */}

        <button
          onClick={onClose}
          className="mt-10 w-full bg-[#1E665A] hover:bg-[#184D47] text-white py-4 rounded-2xl font-semibold transition"
        >
          Close
        </button>

      </div>

    </div>
  );
}