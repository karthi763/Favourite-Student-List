import React, { useState } from "react";
import { useStudents } from "../context/StudentContext";
import { useFavourite } from "../context/FavouriteContext";
import StudentCard from "../components/StudentCard";
import StudentModal from "../components/StudentModal";
import "./StudentListPage.css";

function StudentListPage() {
  const { students } = useStudents();
  const { favourites } = useFavourite();
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div className="page">
      <div className="page-top">
        <div>
          <h1 className="page-title">All Students</h1>
          <p className="page-subtitle">
            Browse, manage, and add students to your favourites list.
          </p>
        </div>
        <button className="btn-add-student" onClick={() => setShowAdd(true)}>
          + Add New Student
        </button>
      </div>

      <div className="stats-bar">
        <div className="stat-chip">
          Total Students: <strong>{students.length}</strong>
        </div>
        <div className="stat-chip">
          Favourited: <strong>{favourites.length}</strong>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🎓</div>
          <h3>No students found</h3>
          <p>Click "Add New Student" to get started.</p>
        </div>
      ) : (
        <div className="student-grid">
          {students.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      )}

      {showAdd && (
        <StudentModal mode="add" student={null} onClose={() => setShowAdd(false)} />
      )}
    </div>
  );
}

export default StudentListPage;
