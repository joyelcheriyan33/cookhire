import { useState } from "react";
import { X } from "lucide-react";

import PersonalStep from "./PersonalStep";
import AddressStep from "./AddressStep";
import IdentityStep from "./IdentityStep";
import SkillsStep from "./SkillsStep";
import AvailabilityStep from "./AvailabilityStep";
import api from "../../utils/api";

export default function RegisterCookModal({
  open,
  onClose,
  onSuccess,
}) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
  // Step 1
  profilePhoto: null,
  fullName: "",
  mobileNumber: "",
  gender: "",
  dateOfBirth: "",

  // Step 2
  houseNo: "",
  street: "",
  city: "",
  district: "",
  pincode: "",
  latitude: "",
  longitude: "",

  // Step 3
  aadhaar: null,
  pan: null,
  policeCertificate: null,
  certificate: null,
  drivingLicense: null,

  // Step 4
  cuisines: [],
  experience: "",
  foodPreference: [],
  serviceTypes: [],

  // Step 5
  availableDays: [],
  languages: [],
  agreeVerification: false,
  agreeTerms: false,
  agreeInformation: false,
});

  if (!open) return null;

  const steps = [
    "Personal",
    "Address",
    "Identity",
    "Skills",
    "Availability",
  ];
  
  const validateStep = () => {
  switch (step) {
    case 1:
      if (!formData.profilePhoto) {
        alert("Please upload your profile photo.");
        return false;
      }

      if (!formData.fullName.trim()) {
        alert("Please enter your full name.");
        return false;
      }

      if (!formData.mobileNumber.trim()) {
        alert("Please enter your mobile number.");
        return false;
      }

      if (!formData.gender) {
        alert("Please select your gender.");
        return false;
      }

      if (!formData.dateOfBirth) {
        alert("Please select your date of birth.");
        return false;
      }

      return true;

    default:
      return true;
  }
};
const resetForm = () => {
  setStep(1);

  setFormData({
    profilePhoto: null,
    fullName: "",
    mobileNumber: "",
    gender: "",
    dateOfBirth: "",

    houseNo: "",
    street: "",
    city: "",
    district: "",
    pincode: "",
    latitude: "",
    longitude: "",

    aadhaar: null,
    pan: null,
    policeCertificate: null,
    certificate: null,
    drivingLicense: null,

    cuisines: [],
    experience: "",
    foodPreference: [],
    serviceTypes: [],

    availableDays: [],
    languages: [],
    agreeVerification: false,
    agreeTerms: false,
    agreeInformation: false,
  });
};

const handleSubmit = async () => {
  try {
    setLoading(true);

    const data = new FormData();

    // Step 1
    data.append("profilePhoto", formData.profilePhoto);
    data.append("fullName", formData.fullName);
    data.append("mobileNumber", formData.mobileNumber);
    data.append("gender", formData.gender);
    data.append("dateOfBirth", formData.dateOfBirth);

    // Step 2
    data.append("houseNo", formData.houseNo);
    data.append("street", formData.street);
    data.append("city", formData.city);
    data.append("district", formData.district);
    data.append("pincode", formData.pincode);
    data.append("latitude", formData.latitude);
    data.append("longitude", formData.longitude);

    // Step 3
    if (formData.aadhaar)
      data.append("aadhaar", formData.aadhaar);

    if (formData.pan)
      data.append("pan", formData.pan);

    if (formData.policeCertificate)
      data.append("policeCertificate", formData.policeCertificate);

    if (formData.certificate)
      data.append("certificate", formData.certificate);

    if (formData.drivingLicense)
      data.append("drivingLicense", formData.drivingLicense);

    // Step 4
    data.append("experience", formData.experience);
    data.append("cuisines", JSON.stringify(formData.cuisines));
    data.append("foodPreference", JSON.stringify(formData.foodPreference));
    data.append("serviceTypes", JSON.stringify(formData.serviceTypes));

    // Step 5
    data.append("availableDays", JSON.stringify(formData.availableDays));
    data.append("languages", JSON.stringify(formData.languages));
    data.append("agreeVerification", formData.agreeVerification);
    data.append("agreeTerms", formData.agreeTerms);
    data.append("agreeInformation", formData.agreeInformation);

    console.log("===== FORM DATA =====");
for (const [key, value] of data.entries()) {
  console.log(key, value);
}

    await api.post("/cooks/register", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    setLoading(false);

    resetForm();

    onClose();

    onSuccess();

  } catch (error) {
    console.error(error);

    setLoading(false);

    alert(
      error.response?.data?.message ||
      "Registration failed."
    );
  }
};

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-center justify-center p-3">

      {/* Modal */}
      <div className="relative w-full max-w-5xl bg-[#F8F7F2] rounded-[28px] shadow-2xl overflow-hidden flex flex-col max-h-[95vh]">

        {/* Header */}
        <div className="bg-[#F7941D] px-5 md:px-8 py-4 flex items-start justify-between">

          <div>
            <h2 className="text-white text-2xl md:text-4xl font-bold">
              Join as a Cook
            </h2>

            <p className="text-orange-100 text-sm md:text-base mt-1">
              Register to start earning from home cooking in Chennai
            </p>
          </div>

          <button
  onClick={() => {
    resetForm();
    onClose();
  }}
            className="w-10 h-10 rounded-full border border-white flex items-center justify-center text-white hover:bg-white hover:text-[#F7941D] transition"
          >
            <X size={20} />
          </button>

        </div>

        {/* Stepper */}
        <div className="bg-white border-b px-4 md:px-8 py-5">

          <div className="relative flex justify-between">

            {/* Dashed line */}

            <div className="absolute left-10 right-10 top-6 border-t border-dashed border-gray-300"></div>

            {steps.map((item, index) => {

              const current = index + 1;

              return (
                <div
                  key={item}
                  className="relative z-10 flex flex-col items-center flex-1"
                >

                  <div
                    className={`
                    w-11
                    h-11
                    rounded-full
                    flex
                    items-center
                    justify-center
                    font-semibold
                    transition-all

                    ${
                      current === step
                        ? "bg-[#F7941D] text-white"
                        : current < step
                        ? "bg-[#1E665A] text-white"
                        : "bg-white border border-gray-400 text-gray-700"
                    }
                  `}
                  >
                    {String(current).padStart(2, "0")}
                  </div>

                  <span className="text-xs md:text-sm mt-2 font-medium">
                    {item}
                  </span>

                </div>
              );
            })}

          </div>

        </div>

        {/* Body */}

        <div className="flex-1 overflow-y-auto p-5 md:p-6">

          {step === 1 && (
  <PersonalStep
    formData={formData}
    setFormData={setFormData}
  />
)}

          {step === 2 && (
  <AddressStep
    formData={formData}
    setFormData={setFormData}
  />
)}

          {step === 3 && (
  <IdentityStep
    formData={formData}
    setFormData={setFormData}
  />
)}

          {step === 4 && (
  <SkillsStep
    formData={formData}
    setFormData={setFormData}
  />
)}
          {step === 5 && (
  <AvailabilityStep
    formData={formData}
    setFormData={setFormData}
  />
)}
        </div>

        {/* Footer */}

        <div className="bg-white border-t px-5 md:px-8 py-4 flex items-center justify-between">

          <button
            disabled={step === 1}
            onClick={() => setStep(step - 1)}
            className="
              px-6
              md:px-8
              py-3
              rounded-xl
              border
              border-gray-400
              disabled:opacity-40
              hover:bg-gray-100
              transition
            "
          >
            Back
          </button>

          <button
            onClick={() => {
  if (!validateStep()) return;

 if (step < 5) {
  setStep(step + 1);
} else {
  console.log(formData);
  handleSubmit();
}
}}
            className="
              bg-[#F7941D]
              hover:bg-orange-600
              text-white
              px-8
              md:px-10
              py-3
              rounded-xl
              font-semibold
              transition
            "
          >
            {step === 5
  ? loading
    ? "Submitting..."
    : "Submit Application"
  : "Next"}
          </button>

        </div>

      </div>

    </div>
  );
}