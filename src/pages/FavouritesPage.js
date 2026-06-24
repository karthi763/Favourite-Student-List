import React from "react";
import { useFavourite } from "../context/FavouriteContext";
import "./FavouritesPage.css";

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

function FavouritesPage() {
  const { favourites, removeFavourite } = useFavourite();

  return (
    <div className="page">
      <h1 className="page-title">Favourite Students</h1>
      <p className="page-subtitle">Your curated list of favourite students.</p>

      {favourites.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">⭐</div>
          <h3>No favourite students added yet</h3>
          <p>Go to the All Students page and click "Add to Favourites".</p>
        </div>
      ) : (
        <>
          <div className="stats-bar">
            <div className="stat-chip">
              Total Favourites: <strong>{favourites.length}</strong>
            </div>
          </div>

          <div className="fav-list">
            {favourites.map((student, index) => {
              const color = AVATAR_COLORS[(student.id - 1) % AVATAR_COLORS.length];
              return (
                <div className="fav-item" key={student.id}>
                  <div className="fav-item-left">
                    <span className="fav-rank">#{index + 1}</span>
                    <div
                      className="avatar"
                      style={{ background: color.bg, color: color.fg }}
                    >
                      {getInitials(student.name)}
                    </div>
                    <div>
                      <div className="student-name">{student.name}</div>
                      <div className="student-meta">
                        Roll: {student.roll} &nbsp;·&nbsp; {student.dept}
                      </div>
                    </div>
                  </div>
                  <button
                    className="btn-remove"
                    onClick={() => removeFavourite(student.id)}
                  >
                    ✕ Remove
                  </button>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default FavouritesPage;
