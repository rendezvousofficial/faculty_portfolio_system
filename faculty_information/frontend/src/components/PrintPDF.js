import React, { useState } from "react";
import axios from "axios";
import { Form, Button, Alert } from "react-bootstrap";

export default function PrintPDF({ facultyId, setFacultyId }) {
  const [localFacultyId, setLocalFacultyId] = useState(facultyId || "");
  const [message, setMessage] = useState("");

  React.useEffect(() => {
    if (facultyId !== undefined && facultyId !== localFacultyId) {
      setLocalFacultyId(facultyId || "");
    }
  }, [facultyId]);

  const handlePrint = async (e) => {
    e.preventDefault();
    try {
      const idToUse = localFacultyId || facultyId;
      if (idToUse && typeof setFacultyId === "function") setFacultyId(idToUse);
      const res = await axios.get(`http://localhost:5000/api/faculty/pdf/${idToUse}`, {
        responseType: "blob"
      });
      const fileURL = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = fileURL;
      link.setAttribute("download", `${facultyId}_faculty.pdf`);
      document.body.appendChild(link);
      link.click();
      setMessage("✅ PDF downloaded successfully!");
    } catch (err) {
      setMessage("❌ Failed to download PDF.");
    }
  };

  return (
    <div>
      <h3>Print Faculty PDF</h3>
      {message && <Alert variant="info">{message}</Alert>}
      <Form onSubmit={handlePrint}>
        <Form.Group>
          <Form.Label>Faculty ID</Form.Label>
          <Form.Control value={localFacultyId || facultyId} onChange={(e) => { setLocalFacultyId(e.target.value); if (typeof setFacultyId === "function") setFacultyId(e.target.value); }} required />
        </Form.Group>
        <Button className="mt-3" type="submit">Download PDF</Button>
      </Form>
    </div>
  );
}
