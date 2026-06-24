import React, { useState, useEffect } from "react";
import { useStudents } from "../context/StudentContext";
import "./StudentModal.css";

const DEPARTMENTS = [
  "Computer Science",
  "Information Tech",
  "Electronics",
  "Mechanical Engg",
  "Civil Engg",
  "Electrical Engg",
];

function StudentModal({ mode, student, onClose }) {
  // mode: "add" | "edit"
  const { addStudent, editStudent } = useStudents();

  const [form, setForm] = useState({ name: "", roll: "", dept: "Computer Science" });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (mode === "edit" && student) {
      setForm({ name: student.name, roll: student.roll, dept: student.dept });
    }
  }, [mode, student]);

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required.";
    if (!form.roll.trim()) errs.roll = "Roll number is required.";
    if (!form.dept) errs.dept = "Department is required.";
    return errs;
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    if (mode === "add") {
      addStudent(form);
    } else {
      editStudent({ ...student, ...form });
    }
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{mode === "add" ? "Add New Student" : "Edit Student"}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="e.g. Rahul Sharma"
              value={form.name}
              onChange={handleChange}
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && <span className="error-msg">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="roll">Roll Number</label>
            <input
              id="roll"
              name="roll"
              type="text"
              placeholder="e.g. CS2401"
              value={form.roll}
              onChange={handleChange}
              className={errors.roll ? "input-error" : ""}
            />
            {errors.roll && <span className="error-msg">{errors.roll}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="dept">Department</label>
            <select
              id="dept"
              name="dept"
              value={form.dept}
              onChange={handleChange}
              className={errors.dept ? "input-error" : ""}
            >
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            {errors.dept && <span className="error-msg">{errors.dept}</span>}
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-submit">
              {mode === "add" ? "Add Student" : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentModal;
