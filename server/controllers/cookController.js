const Cook = require("../models/Cook");

const registerCook = async (req, res) => {
  try {
    const files = req.files || {};

    const cook = await Cook.create({
      // ======================
      // Step 1
      // ======================
      profilePhoto: files.profilePhoto
        ? files.profilePhoto[0].path
        : "",

      fullName: req.body.fullName,
      mobileNumber: req.body.mobileNumber,
      gender: req.body.gender,
      dateOfBirth: req.body.dateOfBirth,

      // ======================
      // Step 2
      // ======================
      houseNo: req.body.houseNo,
      street: req.body.street,
      city: req.body.city,
      district: req.body.district,
      pincode: req.body.pincode,

      latitude: req.body.latitude,
      longitude: req.body.longitude,

      // ======================
      // Step 3
      // ======================
      aadhaar: files.aadhaar
        ? files.aadhaar[0].path
        : "",

      pan: files.pan
        ? files.pan[0].path
        : "",

      policeCertificate: files.policeCertificate
        ? files.policeCertificate[0].path
        : "",

      certificate: files.certificate
        ? files.certificate[0].path
        : "",

      drivingLicense: files.drivingLicense
        ? files.drivingLicense[0].path
        : "",

      // ======================
      // Step 4
      // ======================
      cuisines: req.body.cuisines
        ? JSON.parse(req.body.cuisines)
        : [],

      experience: req.body.experience,

      foodPreference: req.body.foodPreference
        ? JSON.parse(req.body.foodPreference)
        : [],

      serviceTypes: req.body.serviceTypes
        ? JSON.parse(req.body.serviceTypes)
        : [],

      // ======================
      // Step 5
      // ======================
      availableDays: req.body.availableDays
        ? JSON.parse(req.body.availableDays)
        : [],

      languages: req.body.languages
        ? JSON.parse(req.body.languages)
        : [],

      agreeVerification:
        req.body.agreeVerification === "true",

      agreeTerms:
        req.body.agreeTerms === "true",

      agreeInformation:
        req.body.agreeInformation === "true",
    });

    return res.status(201).json({
      success: true,
      message: "Application submitted successfully.",
      cook,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit application.",
      error: error.message,
    });
  }
};

const getAllCooks = async (req, res) => {
  try {
    const cooks = await Cook.find().sort({
      createdAt: -1,
    });

    res.json(cooks);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getCookById = async (req, res) => {
  try {
    const cook = await Cook.findById(req.params.id);

    if (!cook) {
      return res.status(404).json({
        message: "Cook not found",
      });
    }

    res.json(cook);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  registerCook,
  getAllCooks,
  getCookById,
};