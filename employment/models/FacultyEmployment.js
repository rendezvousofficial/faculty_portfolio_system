import mongoose from "mongoose";

const facultyEmploymentSchema = new mongoose.Schema({
  facultyId: { type: String, required: true },
  position: String,
  department: String,
  hireDate: Date,
  status: String,
});

export default mongoose.model("FacultyEmployment", facultyEmploymentSchema);

