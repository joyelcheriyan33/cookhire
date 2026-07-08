import { useState } from "react";

const days = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];

const languages = [
  "Tamil",
  "English",
  "Hindi",
  "Malayalam",
  "Telugu",
  "Kannada",
];

function Chip({ label }) {
  const [selected, setSelected] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setSelected(!selected)}
      className={`
        h-11
        px-5
        rounded-xl
        border
        flex
        items-center
        gap-2
        transition

        ${
          selected
            ? "bg-[#F7941D] text-white border-[#F7941D]"
            : "bg-white border-gray-300 hover:border-[#F7941D]"
        }
      `}
    >
      <div
        className={`w-4 h-4 rounded border ${
          selected ? "bg-white border-white" : "border-gray-400"
        }`}
      />

      {label}
    </button>
  );
}

export default function AvailabilityStep() {
  return (
    <div className="space-y-8">

      {/* Available Days */}

      <div>

        <label className="block mb-4 text-lg font-medium">
          Available Days *
        </label>

        <div className="flex flex-wrap gap-3">

          {days.map((day) => (
            <Chip
              key={day}
              label={day}
            />
          ))}

        </div>

      </div>

      {/* Languages */}

      <div>

        <label className="block mb-4 text-lg font-medium">
          Languages Spoken
        </label>

        <div className="flex flex-wrap gap-3">

          {languages.map((lang) => (
            <Chip
              key={lang}
              label={lang}
            />
          ))}

        </div>

      </div>

      {/* Agreements */}

      <div className="space-y-5">

        <label className="flex items-start gap-3">

          <input
            type="checkbox"
            className="mt-1"
          />

          <span>
            I agree to undergo background verification by CookHire.
            I consent to my Aadhaar and identity documents being verified.
          </span>

        </label>

        <label className="flex items-start gap-3">

          <input
            type="checkbox"
            className="mt-1"
          />

          <span>
            I agree to the{" "}
            <span className="text-[#F7941D] font-medium">
              Terms of Service
            </span>{" "}
            and{" "}
            <span className="text-[#F7941D] font-medium">
              Privacy Policy
            </span>.
          </span>

        </label>

        <label className="flex items-start gap-3">

          <input
            type="checkbox"
            className="mt-1"
          />

          <span>
            I certify that all information provided is accurate.
            False information will result in account termination.
          </span>

        </label>

      </div>

      {/* Notice */}

      <div className="bg-[#FFF6EA] border border-[#F5DDC1] rounded-2xl p-5 text-gray-700 leading-7">

        After submitting, our Chennai team will review your profile
        within <strong>24–48 hours.</strong> Approved cooks get listed
        within <strong>3 working days.</strong>

      </div>

    </div>
  );
}