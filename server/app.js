const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const inquiryRoutes = require("./routes/inquiryRoutes");
const cookRoutes = require("./routes/cookRoutes");

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.use("/api/inquiries", inquiryRoutes);

app.use("/api/cooks", cookRoutes);

module.exports = app;