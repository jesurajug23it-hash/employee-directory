import React from "react";

function EmployeeCard({ name, role, photo, onDelete }) {
  return (
    <div className="employee-card">
      <img src={photo || "https://via.placeholder.com/150"} alt={name} />
      <h3>{name}</h3>
      <p>{role}</p>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
}

export default EmployeeCard;