import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import axios from "axios";
import { generateFacultyPDF } from "./utils/pdfGenerator.js";

dotenv.config();
const app = express();

// Enable CORS so the frontend at http://localhost:3000 can fetch PDFs
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000' }));

app.get("/api/faculty/pdf/:facultyId", async (req, res) => {
  try {
    const { facultyId } = req.params;

    const [personal, academic, employment] = await Promise.all([
      axios.get(`${process.env.PERSONAL_API}/${facultyId}`),
      axios.get(`${process.env.ACADEMIC_API}/${facultyId}`),
      axios.get(`${process.env.EMPLOYMENT_API}/${facultyId}`)
    ]);

    const facultyData = {
      personal: personal.data,
      academic: academic.data,
      employment: employment.data
    };

    // Wait for PDF generation to finish (generateFacultyPDF returns a Promise)
    const filePath = await generateFacultyPDF(facultyData);

    // Send the generated file. Use the callback to handle errors and cleanup.
    res.download(filePath, (err) => {
      if (err) {
        console.error("Error sending PDF:", err);
        // If headers are already sent, just end the response.
        if (!res.headersSent) {
          res.status(500).json({ message: err.message });
        }
      } else {
        // Optionally remove the file after sending to avoid disk buildup.
        try {
          // eslint-disable-next-line node/no-unsupported-features/es-builtins
          import('fs').then(fs => fs.unlink(filePath, () => {}));
        } catch (e) {
          // ignore cleanup errors
        }
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Gateway API running on port ${PORT}`));

