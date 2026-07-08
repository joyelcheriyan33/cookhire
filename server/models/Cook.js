const mongoose = require("mongoose");

const cookSchema = new mongoose.Schema(
  {
    // ===========================
    // STEP 1 - Personal
    // ===========================
    profilePhoto: {
      type: String,
      default: "",
    },

    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    mobileNumber: {
      type: String,
      required: true,
    },

    gender: {
      type: String,
      required: true,
    },

    dateOfBirth: {
      type: Date,
      required: true,
    },

    // ===========================
    // STEP 2 - Address
    // ===========================
    houseNo: {
      type: String,
      required: true,
    },

    street: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    district: {
      type: String,
      required: true,
    },

    pincode: {
      type: String,
      required: true,
    },

    latitude: {
      type: Number,
    },

    longitude: {
      type: Number,
    },

    // ===========================
    // STEP 3 - Identity
    // ===========================
    aadhaar: {
      type: String,
      default: "",
    },

    pan: {
      type: String,
      default: "",
    },

    policeCertificate: {
      type: String,
      default: "",
    },

    certificate: {
      type: String,
      default: "",
    },

    drivingLicense: {
      type: String,
      default: "",
    },

    // ===========================
    // STEP 4 - Skills
    // ===========================
    cuisines: [
      {
        type: String,
      },
    ],

    experience: {
      type: String,
      required: true,
    },

    foodPreference: [
      {
        type: String,
      },
    ],

    serviceTypes: [
      {
        type: String,
      },
    ],

    // ===========================
    // STEP 5 - Availability
    // ===========================
    availableDays: [
      {
        type: String,
      },
    ],

    languages: [
      {
        type: String,
      },
    ],

    agreeVerification: {
      type: Boolean,
      default: false,
    },

    agreeTerms: {
      type: Boolean,
      default: false,
    },

    agreeInformation: {
      type: Boolean,
      default: false,
    },

    // ===========================
    // Status
    // ===========================
    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Cook", cookSchema);