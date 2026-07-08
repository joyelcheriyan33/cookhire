const express = require("express");

const router = express.Router();

const {
  createInquiry,
  getAllInquiries,
  getInquiryById,
} = require("../controllers/inquiryController");

// Create Inquiry
router.post("/", createInquiry);

// Get All Inquiries
router.get("/", getAllInquiries);

// Get Inquiry By ID
router.get("/:id", getInquiryById);

module.exports = router;