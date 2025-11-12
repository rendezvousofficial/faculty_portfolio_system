import express from "express";
import {
  createEmployment,
  getAllEmployment,
  getEmploymentByFacultyId,
  updateEmployment,
  deleteEmployment
} from "../controllers/employmentController.js";

const router = express.Router();

router.post("/", createEmployment);
router.get("/", getAllEmployment);
router.get("/:facultyId", getEmploymentByFacultyId);
router.put("/:facultyId", updateEmployment);
router.delete("/:facultyId", deleteEmployment);

export default router;

