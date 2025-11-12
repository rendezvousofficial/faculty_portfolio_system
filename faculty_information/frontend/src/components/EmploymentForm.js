import React, { useState } from "react";
import axios from "axios";
import { Form, Button, Alert } from "react-bootstrap";

export default function EmploymentForm({ facultyId, setFacultyId }) {
	const [form, setForm] = useState({ facultyId: facultyId || "", position: "", department: "", startDate: "", endDate: "" });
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
			await axios.post("http://localhost:5003/api/employment", form);
			setMessage("✅ Employment info saved successfully!");
		} catch (err) {
			setMessage("❌ Error saving data.");
		}
	};

	return (
		<div>
			<h3>Employment Information</h3>
			{message && <Alert variant="info">{message}</Alert>}
			<Form onSubmit={handleSubmit}>
				<Form.Group>
					<Form.Label>Faculty ID</Form.Label>
					<Form.Control name="facultyId" value={form.facultyId} onChange={handleChange} required />
				</Form.Group>
				<Form.Group>
					<Form.Label>Position</Form.Label>
					<Form.Control name="position" value={form.position} onChange={handleChange} />
				</Form.Group>
				<Form.Group>
					<Form.Label>Department</Form.Label>
					<Form.Control name="department" value={form.department} onChange={handleChange} />
				</Form.Group>
				<Form.Group>
					<Form.Label>Start Date</Form.Label>
					<Form.Control name="startDate" type="date" value={form.startDate} onChange={handleChange} />
				</Form.Group>
				<Form.Group>
					<Form.Label>End Date</Form.Label>
					<Form.Control name="endDate" type="date" value={form.endDate} onChange={handleChange} />
				</Form.Group>
				<Button className="mt-3" type="submit">Save</Button>
			</Form>
		</div>
	);
}
