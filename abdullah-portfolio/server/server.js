require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const contactRoutes = require("./routes/contact");

const app = express();

const allowed = process.env.CLIENT_URL.split(",").map((s) => s.trim());
app.use(cors({ origin: allowed }));
app.use(express.json({ limit: "10kb" }));
app.use("/api/contact", contactRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT || 5000, () =>
      console.log("Server running")
    );
  })
  .catch((err) => console.error("DB error:", err));