import FacultyEmployment from "../models/FacultyEmployment.js";

export const createEmployment = async (req, res) => {
  try {
    const newEmployment = new FacultyEmployment(req.body);
    await newEmployment.save();
    res.status(201).json(newEmployment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllEmployment = async (req, res) => {
  try {
    const data = await FacultyEmployment.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getEmploymentByFacultyId = async (req, res) => {
  try {
    const employment = await FacultyEmployment.findOne({ facultyId: req.params.facultyId });
    if (!employment) return res.status(404).json({ message: "Not found" });
    res.json(employment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateEmployment = async (req, res) => {
  try {
    const updated = await FacultyEmployment.findOneAndUpdate(
      { facultyId: req.params.facultyId },
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteEmployment = async (req, res) => {
  try {
    const deleted = await FacultyEmployment.findOneAndDelete({ facultyId: req.params.facultyId });
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

