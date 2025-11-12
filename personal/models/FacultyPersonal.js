import mongoose from "mongoose";

const facultyPersonalSchema = new mongoose.Schema({
  facultyId: { type: String, required: true, unique: true },
  name: String,
  age: Number,
  gender: String,
  contact: String,
});

export default mongoose.model("FacultyPersonal", facultyPersonalSchema);

