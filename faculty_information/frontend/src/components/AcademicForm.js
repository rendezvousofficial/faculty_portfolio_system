import React, { useState } from "react";
import axios from "axios";
import { Form, Button, Alert } from "react-bootstrap";

export default function AcademicForm({ facultyId, setFacultyId }) {
  const [form, setForm] = useState({ facultyId: facultyId || "", degree: "", specialization: "", university: "", yearGraduated: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const next = { ...form, [e.target.name]: e.target.value };
    setForm(next);
    if (e.target.name === "facultyId" && typeof setFacultyId === "function") {
      setFacultyId(e.target.value);
    }
  };

  React.useEffect(() => {
    if (facultyId !== undefined && facultyId !== form.facultyId) {
      setForm((f) => ({ ...f, facultyId }));
    }
  }, [facultyId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5002/api/academic", form);
      setMessage("✅ Academic info saved successfully!");
    } catch (err) {
      setMessage("❌ Error saving data.");
    }
  };

  return (
    <div>
      <h3>Academic Information</h3>
      {message && <Alert variant="info">{message}</Alert>}
      <Form onSubmit={handleSubmit}>
        <Form.Group>
          <Form.Label>Faculty ID</Form.Label>
          <Form.Control name="facultyId" value={form.facultyId} onChange={handleChange} required />
        </Form.Group>
        <Form.Group>
          <Form.Label>Degree</Form.Label>
          <Form.Control name="degree" value={form.degree} onChange={handleChange} />
        </Form.Group>
        <Form.Group>
          <Form.Label>Specialization</Form.Label>
          <Form.Control name="specialization" value={form.specialization} onChange={handleChange} />
        </Form.Group>
        <Form.Group>
          <Form.Label>University</Form.Label>
          <Form.Control name="university" value={form.university} onChange={handleChange} />
        </Form.Group>
        <Form.Group>
          <Form.Label>Year Graduated</Form.Label>
          <Form.Control name="yearGraduated" type="number" value={form.yearGraduated} onChange={handleChange} />
        </Form.Group>
        <Button className="mt-3" type="submit">Save</Button>
      </Form>
    </div>
  );
}
