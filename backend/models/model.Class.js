import mongoose from "mongoose";

const classSchema = new mongoose.Schema({
  title: String,
  description: String,
  subject: String,
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

export default mongoose.model("Class", classSchema);
