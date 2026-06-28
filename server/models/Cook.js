const mongoose = require("mongoose");

const cookSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    experience: {
      type: Number,
      required: true,
    },

    specialization: {
      type: String,
      required: true,
    },

    workType: {
      type: String,
      required: true,
    },

    expectedSalary: {
      type: Number,
      required: true,
    },

    profilePhoto: {
      type: String,
    },

    idProof: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Cook", cookSchema);