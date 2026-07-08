import { Upload } from "lucide-react";

function UploadBox({
  title,
  subtitle,
}) {
  return (
    <div>
      <label className="block mb-2 font-medium text-[#2E2E2E]">
        {title}
      </label>

      <label
        className="
          h-40
          rounded-2xl
          border-2
          border-dashed
          border-gray-300
          bg-white
          hover:border-[#F7941D]
          transition
          cursor-pointer
          flex
          flex-col
          items-center
          justify-center
        "
      >
        <Upload
          size={30}
          className="text-[#F7941D]"
        />

        <p className="mt-3 font-medium text-lg">
          Upload {title.replace("*", "").trim()}
        </p>

        <span className="text-sm text-gray-400 mt-1">
          {subtitle}
        </span>

        <input
          type="file"
          className="hidden"
        />
      </label>
    </div>
  );
}

export default function IdentityStep() {
  return (
    <div className="space-y-8">

      <p className="text-gray-700 text-lg">
        All documents are stored securely and used only for
        background verification.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <UploadBox
          title="Aadhaar Card *"
          subtitle="Front & Back (JPG / PDF)"
        />

        <UploadBox
          title="PAN Card (Optional)"
          subtitle="Optional"
        />

        <UploadBox
          title="Police Verification Certificate *"
          subtitle="Within 6 Months"
        />

        <UploadBox
          title="Certificate *"
          subtitle="FSSAI or Similar"
        />

        <UploadBox
          title="Driving License (Optional)"
          subtitle="Optional"
        />

      </div>

    </div>
  );
}