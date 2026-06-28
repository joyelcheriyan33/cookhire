const express = require("express");
const router = express.Router();

const {
  registerCook,
  getAllCooks,
} = require("../controllers/cookController");

const upload = require("../middleware/upload");

router.post(
  "/",
  upload.fields([
    { name: "profilePhoto", maxCount: 1 },
    { name: "idProof", maxCount: 1 },
  ]),
  registerCook
);

router.get("/", getAllCooks);

module.exports = router;