const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    mobileNumber: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      default: "",
    },

    location: {
      type: String,
      required: true,
    },

    foodPreference: {
      type: String,
      required: true,
    },

    mealsRequired: {
      type: String,
      required: true,
    },

    preferredGender: {
      type: String,
      required: true,
    },

    familySize: {
      type: String,
      required: true,
    },

    additionalRequirement: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["Pending", "Matched", "Completed"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Inquiry", inquirySchema);