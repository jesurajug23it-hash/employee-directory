import React, { useState } from "react";
import "./App.css";
import EmployeeCard  from "./EmployeeCard";

function App() {
  const [employees, setEmployees] = useState([
    { name: "Jesuarj Cardoza", role: "Developer", photo: "https://via.placeholder.com/150" },
    { name: "Arun", role: "Designer", photo: "https://via.placeholder.com/150" },
    { name: "Joseph", role: "Tester", photo: "https://via.placeholder.com/150" }
  ]);

  const [newEmployee, setNewEmployee] = useState({ name: "", role: "", photo: "" });

  const handleChange = (e) => {
    setNewEmployee({ ...newEmployee, [e.target.name]: e.target.value });
  };

  const addEmployee = (e) => {
    e.preventDefault();
    if (!newEmployee.name || !newEmployee.role) {
      alert("Name and Role are required!");
      return;
    }
    setEmployees([...employees, newEmployee]);
    setNewEmployee({ name: "", role: "", photo: "" });
  };

  const deleteEmployee = (index) => {
    const updated = employees.filter((_, i) => i !== index);
    setEmployees(updated);
  };

  return (
    <div className="App">
      <h1>Employee Directory</h1>
      <p>Total Employees: {employees.length}</p>

      <form className="employee-form" onSubmit={addEmployee}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={newEmployee.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="role"
          placeholder="Enter Role"
          value={newEmployee.role}
          onChange={handleChange}
        />
        <input
          type="text"
          name="photo"
          placeholder="Enter Image URL"
          value={newEmployee.photo}
          onChange={handleChange}
        />
        <button type="submit">Add Employee</button>
      </form>

      <div className="employee-list">
        {employees.map((emp, index) => (
          <EmployeeCard
            key={index}
            name={emp.name}
            role={emp.role}
            photo={emp.photo}
            onDelete={() => deleteEmployee(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;