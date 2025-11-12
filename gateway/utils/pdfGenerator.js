import PDFDocument from "pdfkit";
import fs from "fs";

// Return a Promise that resolves when the PDF file has been fully written.
export const generateFacultyPDF = (facultyData) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument();
      const filePath = `./faculty_${facultyData.personal.facultyId}.pdf`;
      const stream = fs.createWriteStream(filePath);

      stream.on("finish", () => resolve(filePath));
      stream.on("error", (err) => reject(err));

      doc.pipe(stream);

      doc.fontSize(20).text("Faculty Information", { align: "center" }).moveDown();
      doc.fontSize(14).text(`Name: ${facultyData.personal.name}`);
      doc.text(`Age: ${facultyData.personal.age}`);
      doc.text(`Gender: ${facultyData.personal.gender}`);
      doc.text(`Contact: ${facultyData.personal.contact}`).moveDown();

      doc.text("Academic Details:");
      doc.text(`Degree: ${facultyData.academic.degree}`);
      doc.text(`Specialization: ${facultyData.academic.specialization}`);
      doc.text(`University: ${facultyData.academic.university}`);
      doc.text(`Year Graduated: ${facultyData.academic.yearGraduated}`).moveDown();

      doc.text("Employment Details:");
      doc.text(`Position: ${facultyData.employment.position}`);
      doc.text(`Department: ${facultyData.employment.department}`);
      doc.text(`Hire Date: ${facultyData.employment.hireDate}`);
      doc.text(`Status: ${facultyData.employment.status}`);

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
};

