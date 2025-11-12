import express from "express";
import {
  createAcademic,
  getAllAcademic,
  getAcademicByFacultyId,
  updateAcademic,
  deleteAcademic
} from "../controllers/academicController.js";

const router = express.Router();

router.post("/", createAcademic);
router.get("/", getAllAcademic);
router.get("/:facultyId", getAcademicByFacultyId);
router.put("/:facultyId", updateAcademic);
router.delete("/:facultyId", deleteAcademic);

export default router;
