const Cook = require("../models/Cook");

const registerCook = async (req, res) => {
  try {
    const {
      fullName,
      phone,
      email,
      address,
      experience,
      specialization,
      workType,
      expectedSalary,
    } = req.body;

    const cook = await Cook.create({
      fullName,
      phone,
      email,
      address,
      experience,
      specialization,
      workType,
      expectedSalary,

      profilePhoto: req.files?.profilePhoto
        ? req.files.profilePhoto[0].filename
        : "",

      idProof: req.files?.idProof
        ? req.files.idProof[0].filename
        : "",
    });

    res.status(201).json({
      success: true,
      message: "Cook registered successfully",
      cook,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllCooks = async (req, res) => {
  try {
    const cooks = await Cook.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      cooks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  registerCook,
  getAllCooks,
};