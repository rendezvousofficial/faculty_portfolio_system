import React, { useState } from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import PersonalForm from "./components/PersonalForm";
import AcademicForm from "./components/AcademicForm";
import EmploymentForm from "./components/EmploymentForm";
import PrintPDF from "./components/PrintPDF";
import Dashboard from "./components/Dashboard";

function App() {
  const [view, setView] = React.useState("personal");
  // shared facultyId so forms can auto-populate each other
  const [facultyId, setFacultyId] = useState("");

  const renderView = () => {
    switch (view) {
      case "dashboard":
        return <Dashboard />;
      case "academic":
        return <AcademicForm facultyId={facultyId} setFacultyId={setFacultyId} />;
      case "employment":
        return <EmploymentForm facultyId={facultyId} setFacultyId={setFacultyId} />;
      case "print":
        return <PrintPDF facultyId={facultyId} setFacultyId={setFacultyId} />;
      default:
        return <PersonalForm facultyId={facultyId} setFacultyId={setFacultyId} />;
    }
  };

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand>Faculty Information System</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link onClick={() => setView("personal")}>Personal</Nav.Link>
            <Nav.Link onClick={() => setView("dashboard")}>Dashboard</Nav.Link>
            <Nav.Link onClick={() => setView("academic")}>Academic</Nav.Link>
            <Nav.Link onClick={() => setView("employment")}>Employment</Nav.Link>
            <Nav.Link onClick={() => setView("print")}>Print PDF</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
      <Container className="mt-4">{renderView()}</Container>
    </>
  );
}

export default App;