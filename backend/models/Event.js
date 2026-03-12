const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  subject: { type: String, default: "other" },
  type: { type: String, enum: ["lecture", "lab", "exam", "assignment", "other"], default: "other" },
  day: { type: String, enum: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] },
  startTime: { type: String },
  endTime: { type: String },
  color: { type: String, default: "#c8f060" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Event", eventSchema);