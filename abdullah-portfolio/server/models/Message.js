const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, trim: true, lowercase: true, maxlength: 120 },
    subject: { type: String, trim: true, maxlength: 150 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    read: { type: Boolean, default: false }, // tum parh chuke ho ya nahi
  },
  { timestamps: true } // createdAt aur updatedAt khud ban jate hain
);

module.exports = mongoose.model("Message", messageSchema);