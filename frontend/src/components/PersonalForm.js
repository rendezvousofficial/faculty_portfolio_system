import React, { useState } from "react";
import axios from "axios";
import { Form, Button, Alert } from "react-bootstrap";

export default function PersonalForm({ facultyId, setFacultyId }) {
  const [form, setForm] = useState({ facultyId: facultyId || "", name: "", age: "", gender: "", contact: "" });
  const [message, setMessage] = useState("");

  // keep local form in sync and update shared facultyId when changed
  const handleChange = (e) => {
    const next = { ...form, [e.target.name]: e.target.value };
    setForm(next);
    if (e.target.name === "facultyId" && typeof setFacultyId === "function") {
      setFacultyId(e.target.value);
    }
  };

  // If parent facultyId changes, sync into local form
  React.useEffect(() => {
    if (facultyId !== undefined && facultyId !== form.facultyId) {
      setForm((f) => ({ ...f, facultyId }));
    }
  }, [facultyId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5001/api/personal", form);
      setMessage("✅ Personal info saved successfully!");
    } catch (err) {
      setMessage("❌ Error saving data.");
    }
  };

  return (
    <div>
      <h3>Personal Information</h3>
      {message && <Alert variant="info">{message}</Alert>}
      <Form onSubmit={handleSubmit}>
        <Form.Group>
          <Form.Label>Faculty ID</Form.Label>
          <Form.Control name="facultyId" value={form.facultyId} onChange={handleChange} required />
        </Form.Group>
        <Form.Group>
          <Form.Label>Name</Form.Label>
          <Form.Control name="name" value={form.name} onChange={handleChange} required />
        </Form.Group>
        <Form.Group>
          <Form.Label>Age</Form.Label>
          <Form.Control name="age" type="number" value={form.age} onChange={handleChange} />
        </Form.Group>
        <Form.Group>
          <Form.Label>Gender</Form.Label>
          <Form.Control name="gender" value={form.gender} onChange={handleChange} />
        </Form.Group>
        <Form.Group>
          <Form.Label>Contact</Form.Label>
          <Form.Control name="contact" value={form.contact} onChange={handleChange} />
        </Form.Group>
        <Button className="mt-3" type="submit">Save</Button>
      </Form>
    </div>
  );
}
