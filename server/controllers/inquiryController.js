const Inquiry = require("../models/Inquiry");

// ==============================
// Create Inquiry
// ==============================

const createInquiry = async (req, res) => {
  try {
    const inquiry = await Inquiry.create({
      fullName: req.body.fullName,
      mobileNumber: req.body.mobileNumber,
      email: req.body.email,
      location: req.body.location,
      foodPreference: req.body.foodPreference,
      mealsRequired: req.body.mealsRequired,
      preferredGender: req.body.preferredGender,
      familySize: req.body.familySize,
      additionalRequirement: req.body.additionalRequirement,
    });

    return res.status(201).json({
      success: true,
      message: "Inquiry submitted successfully.",
      inquiry,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit inquiry.",
      error: error.message,
    });
  }
};

// ==============================
// Get All Inquiries
// ==============================

const getAllInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({
      createdAt: -1,
    });

    res.json(inquiries);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==============================
// Get Inquiry By Id
// ==============================

const getInquiryById = async (req, res) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);

    if (!inquiry) {
      return res.status(404).json({
        message: "Inquiry not found",
      });
    }

    res.json(inquiry);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createInquiry,
  getAllInquiries,
  getInquiryById,
};