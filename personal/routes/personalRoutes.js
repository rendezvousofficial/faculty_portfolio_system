import express from "express";
import {
  createPersonal,
  getAllPersonal,
  getPersonalByFacultyId,
  updatePersonal,
  deletePersonal
} from "../controllers/personalController.js";

const router = express.Router();

router.post("/", createPersonal);
router.get("/", getAllPersonal);
router.get("/:facultyId", getPersonalByFacultyId);
router.put("/:facultyId", updatePersonal);
router.delete("/:facultyId", deletePersonal);

export default router;

