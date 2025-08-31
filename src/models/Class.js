import mongoose from "mongoose";

const ClassSchema = new mongoose.Schema({
  title: { type: String, required: true }, // e.g., "Math for Grade 10"
  tutor: { type: String, required: true },
  subject: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true }, // per hour or per class
  duration: { type: Number, default: 1 }, // duration in hours
  date: { type: Date, default: Date.now },
  studentsEnrolled: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }],
});

export default mongoose.models.Class || mongoose.model("Class", ClassSchema);
