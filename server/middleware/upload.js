const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Create folders if they don't exist
const profilePath = "uploads/profile";
const documentPath = "uploads/documents";

if (!fs.existsSync(profilePath)) {
  fs.mkdirSync(profilePath, { recursive: true });
}

if (!fs.existsSync(documentPath)) {
  fs.mkdirSync(documentPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === "profilePhoto") {
      cb(null, profilePath);
    } else {
      cb(null, documentPath);
    }
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);

    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = [
    "image/jpeg",
    "image/png",
    "image/jpg",
    "application/pdf",
  ];

  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, PNG and PDF files are allowed."));
  }
};

const upload = multer({
  storage,
  fileFilter,
});

module.exports = upload;