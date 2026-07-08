import { CheckCircle2 } from "lucide-react";

export default function RegisterSuccessModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          bg-white
          rounded-[34px]
          w-full
          max-w-[780px]
          px-8
          md:px-14
          py-12
          text-center
          shadow-[0_30px_80px_rgba(0,0,0,0.25)]
          animate-[fadeIn_.25s_ease]
        "
      >
        {/* Success Icon */}

        <div className="flex justify-center">
          <div className="relative">

            <div className="w-36 h-36 rounded-full bg-[#F3FFF7] flex items-center justify-center">

              <div className="w-28 h-28 rounded-full bg-[#22C55E] flex items-center justify-center shadow-lg">

                <CheckCircle2
                  size={56}
                  strokeWidth={3}
                  className="text-white"
                />

              </div>

            </div>

          </div>
        </div>

        {/* Heading */}

        <h2 className="mt-8 text-[#184D47] text-4xl md:text-6xl font-bold">
          Application Submitted!
        </h2>

        {/* Description */}

        <p className="mt-6 text-gray-700 text-lg md:text-2xl leading-9">
          Thank you for registering as a cook on CookHire.
          <br />
          Our Chennai team will review your profile and
          <br />
          call you within <strong>24–48 hours.</strong>
        </p>

        {/* Button */}

        <button
          onClick={onClose}
          className="
            mt-10
            bg-[#F7941D]
            hover:bg-orange-600
            text-white
            font-semibold
            text-xl
            px-12
            py-4
            rounded-2xl
            shadow-lg
            transition-all
            duration-300
            hover:scale-105
          "
        >
          Close
        </button>
      </div>
    </div>
  );
}