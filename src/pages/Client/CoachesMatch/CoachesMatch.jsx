import React from "react";
import "./CoachesMatch.css";

function CoachCard({ coach, onViewProfile }) {
  return (
    <div className="coach-card">
      <div className="coach-avatar" aria-hidden="true">
        <div className="coach-avatar-inner" />
      </div>

      <div className="coach-name">{coach.name}</div>
      <div className="coach-meta">{coach.sport}</div>
      <div className="coach-meta">{coach.experience}</div>

      <button
        className="coach-viewBtn"
        onClick={() => onViewProfile?.(coach)}
      >
        View Profile
      </button>
    </div>
  );
}

export default function CoachesMatch({
  coaches = [
    { id: 1, name: "Coach Name", sport: "Sport", experience: "Experience" },
    { id: 2, name: "Coach Name", sport: "Sport", experience: "Experience" },
    { id: 3, name: "Coach Name", sport: "Sport", experience: "Experience" },
    { id: 4, name: "Coach Name", sport: "Sport", experience: "Experience" },
    { id: 5, name: "Coach Name", sport: "Sport", experience: "Experience" },
    { id: 6, name: "Coach Name", sport: "Sport", experience: "Experience" },
  ],
  onBack,
  onViewProfile,
}) {
  return (
    <div className="cm-container">
      <div className="cm-panel">
        <h2 className="cm-title">Coaches that match your preferences</h2>

        <div className="cm-grid">
          {coaches.map((c) => (
            <CoachCard key={c.id} coach={c} onViewProfile={onViewProfile} />
          ))}
        </div>
      </div>

      <div className="cm-footer">
        <button className="cm-back" onClick={onBack}>
          Back
        </button>
      </div>
    </div>
  );
}
