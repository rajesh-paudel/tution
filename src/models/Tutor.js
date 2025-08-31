import mongoose from "mongoose";

const TutorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  subject: { type: String, required: true },
  price: { type: Number, required: true },
  experience: { type: Number },
  bio: { type: String },
});

export default mongoose.models.Tutor || mongoose.model("Tutor", TutorSchema);
