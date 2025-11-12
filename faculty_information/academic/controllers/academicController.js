import FacultyAcademic from "../models/FacultyAcademic.js";

export const createAcademic = async (req, res) => {
  try {
    const newAcademic = new FacultyAcademic(req.body);
    await newAcademic.save();
    res.status(201).json(newAcademic);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllAcademic = async (req, res) => {
  try {
    const data = await FacultyAcademic.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAcademicByFacultyId = async (req, res) => {
  try {
    const academic = await FacultyAcademic.findOne({ facultyId: req.params.facultyId });
    if (!academic) return res.status(404).json({ message: "Not found" });
    res.json(academic);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateAcademic = async (req, res) => {
  try {
    const updated = await FacultyAcademic.findOneAndUpdate(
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

export const deleteAcademic = async (req, res) => {
  try {
    const deleted = await FacultyAcademic.findOneAndDelete({ facultyId: req.params.facultyId });
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

