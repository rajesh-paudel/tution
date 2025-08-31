import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ["teacher", "student"], required: true },
  bio: String,
});

export default mongoose.model("User", userSchema);
