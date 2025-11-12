import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, Spinner, Alert } from "react-bootstrap";

export default function Dashboard() {
  const [personal, setPersonal] = useState([]);
  const [academic, setAcademic] = useState([]);
  const [employment, setEmployment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      setError("");
      try {
        const [pRes, aRes, eRes] = await Promise.all([
          axios.get("http://localhost:5001/api/personal"),
          axios.get("http://localhost:5002/api/academic"),
          axios.get("http://localhost:5003/api/employment")
        ]);
        setPersonal(Array.isArray(pRes.data) ? pRes.data : []);
        setAcademic(Array.isArray(aRes.data) ? aRes.data : []);
        setEmployment(Array.isArray(eRes.data) ? eRes.data : []);
      } catch (err) {
        setError(err?.response?.data?.message || err.message || "Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  if (loading) {
    return (
      <div className="text-center">
        <Spinner animation="border" role="status" />
      </div>
    );
  }

  if (error) {
    return <Alert variant="danger">Error loading dashboard: {error}</Alert>;
  }

  return (
    <div>
      <h3>Dashboard</h3>

      <section className="mb-4">
        <h5>Personal ({personal.length})</h5>
        <Table striped bordered hover size="sm">
          <thead>
            <tr>
              <th>Faculty ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Contact</th>
            </tr>
          </thead>
          <tbody>
            {personal.map((p) => (
              <tr key={p.facultyId || p._id}>
                <td>{p.facultyId}</td>
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.gender}</td>
                <td>{p.contact}</td>
              </tr>
            ))}
            {personal.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center">No personal records</td>
              </tr>
            )}
          </tbody>
        </Table>
      </section>

      <section className="mb-4">
        <h5>Academic ({academic.length})</h5>
        <Table striped bordered hover size="sm">
          <thead>
            <tr>
              <th>Faculty ID</th>
              <th>Degree</th>
              <th>Specialization</th>
              <th>University</th>
              <th>Year Graduated</th>
            </tr>
          </thead>
          <tbody>
            {academic.map((a) => (
              <tr key={a.facultyId || a._id}>
                <td>{a.facultyId}</td>
                <td>{a.degree}</td>
                <td>{a.specialization}</td>
                <td>{a.university}</td>
                <td>{a.yearGraduated}</td>
              </tr>
            ))}
            {academic.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center">No academic records</td>
              </tr>
            )}
          </tbody>
        </Table>
      </section>

      <section className="mb-4">
        <h5>Employment ({employment.length})</h5>
        <Table striped bordered hover size="sm">
          <thead>
            <tr>
              <th>Faculty ID</th>
              <th>Position</th>
              <th>Department</th>
              <th>Hire Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {employment.map((e) => (
              <tr key={e.facultyId || e._id}>
                <td>{e.facultyId}</td>
                <td>{e.position}</td>
                <td>{e.department}</td>
                <td>{e.hireDate ? new Date(e.hireDate).toLocaleDateString() : ""}</td>
                <td>{e.status}</td>
              </tr>
            ))}
            {employment.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center">No employment records</td>
              </tr>
            )}
          </tbody>
        </Table>
      </section>
    </div>
  );
}