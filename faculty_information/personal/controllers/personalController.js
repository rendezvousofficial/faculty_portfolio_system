import FacultyPersonal from "../models/FacultyPersonal.js";

export const createPersonal = async (req, res) => {
  try {
    const newPersonal = new FacultyPersonal(req.body);
    await newPersonal.save();
    res.status(201).json(newPersonal);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllPersonal = async (req, res) => {
  try {
    const list = await FacultyPersonal.find();
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getPersonalByFacultyId = async (req, res) => {
  try {
    const personal = await FacultyPersonal.findOne({ facultyId: req.params.facultyId });
    if (!personal) return res.status(404).json({ message: "Not found" });
    res.json(personal);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updatePersonal = async (req, res) => {
  try {
    const updated = await FacultyPersonal.findOneAndUpdate(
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

export const deletePersonal = async (req, res) => {
  try {
    const deleted = await FacultyPersonal.findOneAndDelete({ facultyId: req.params.facultyId });
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

