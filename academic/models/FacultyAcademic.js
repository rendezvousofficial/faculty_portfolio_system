import mongoose from "mongoose";

const facultyAcademicSchema = new mongoose.Schema({
  facultyId: { type: String, required: true },
  degree: String,
  specialization: String,
  university: String,
  yearGraduated: Number,
});

export default mongoose.model("FacultyAcademic", facultyAcademicSchema);

