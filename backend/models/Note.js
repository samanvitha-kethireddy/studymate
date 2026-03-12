const mongoose = require("mongoose");

const attachmentSchema = new mongoose.Schema({
  filename: String,
  originalname: String,
  mimetype: String,
  size: Number,
  path: String,
  uploadedAt: { type: Date, default: Date.now },
});

const noteSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  body: { type: String, default: "" },
  subject: {
    type: String,
    enum: ["os", "dbms", "java", "cn", "fcs", "eng", "other"],
    default: "other",
  },
  tags: [String],
  attachments: [attachmentSchema],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

noteSchema.pre("save", function () {
  this.updatedAt = new Date();
});

module.exports = mongoose.model("Note", noteSchema);