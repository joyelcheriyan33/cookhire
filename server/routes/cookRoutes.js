const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const {
  registerCook,
  getAllCooks,
  getCookById,
} = require("../controllers/cookController");

// ===============================
// Upload Fields
// ===============================

const uploadFields = upload.fields([
  {
    name: "profilePhoto",
    maxCount: 1,
  },
  {
    name: "aadhaar",
    maxCount: 1,
  },
  {
    name: "pan",
    maxCount: 1,
  },
  {
    name: "policeCertificate",
    maxCount: 1,
  },
  {
    name: "certificate",
    maxCount: 1,
  },
  {
    name: "drivingLicense",
    maxCount: 1,
  },
]);

// ===============================
// Routes
// ===============================

// Register Cook
router.post("/register", uploadFields, registerCook);

// Get All Cooks
router.get("/", getAllCooks);

// Get Cook By ID
router.get("/:id", getCookById);

module.exports = router;