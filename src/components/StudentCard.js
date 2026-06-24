import React, { useState } from "react";
import { useFavourite } from "../context/FavouriteContext";
import { useStudents } from "../context/StudentContext";
import StudentModal from "./StudentModal";
import DeleteConfirm from "./DeleteConfirm";
import "./StudentCard.css";

function getInitials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const AVATAR_COLORS = [
  { bg: "#e9d8fd", fg: "#6b46c1" },
  { bg: "#bee3f8", fg: "#2b6cb0" },
  { bg: "#c6f6d5", fg: "#276749" },
  { bg: "#fed7d7", fg: "#c53030" },
  { bg: "#fefcbf", fg: "#b7791f" },
  { bg: "#e2e8f0", fg: "#4a5568" },
];

function StudentCard({ student }) {
  const { addFavourite, isFavourite } = useFavourite();
  const { deleteStudent } = useStudents();
  const fav = isFavourite(student.id);
  const color = AVATAR_COLORS[(student.id - 1) % AVATAR_COLORS.length];

  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  function handleDelete() {
    deleteStudent(student.id);
    setShowDelete(false);
  }

  return (
    <>
      <div className={`student-card ${fav ? "is-fav" : ""}`}>
        <div className="card-header">
          <div className="avatar" style={{ background: color.bg, color: color.fg }}>
            {getInitials(student.name)}
          </div>
          <div className="card-info">
            <div className="student-name">{student.name}</div>
            <div className="student-roll">Roll No: {student.roll}</div>
            <div className="student-dept">{student.dept}</div>
          </div>
        </div>

        {fav && <span className="fav-badge">⭐ Added to Favourites</span>}

        <button
          className={`btn ${fav ? "btn-added" : "btn-add"}`}
          onClick={() => addFavourite(student)}
          disabled={fav}
        >
          {fav ? "✓ Already in Favourites" : "+ Add to Favourites"}
        </button>

        <div className="card-actions">
          <button className="btn-edit" onClick={() => setShowEdit(true)}>
            ✏️ Edit
          </button>
          <button className="btn-delete" onClick={() => setShowDelete(true)}>
            🗑️ Delete
          </button>
        </div>
      </div>

      {showEdit && (
        <StudentModal mode="edit" student={student} onClose={() => setShowEdit(false)} />
      )}
      {showDelete && (
        <DeleteConfirm
          student={student}
          onConfirm={handleDelete}
          onCancel={() => setShowDelete(false)}
        />
      )}
    </>
  );
}

export default StudentCard;
