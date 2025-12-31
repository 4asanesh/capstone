import React from "react";
import "./RoleSelection.css";

export default function RoleSelection({ onSelect }) {
  return (
    <div className="role-container">
      <div className="role-content">
        <h2 className="role-title">Choose your role</h2>

        <button
          className="role-btn primary"
          onClick={() => onSelect("client")}
        >
          I'm a Client
        </button>

        <button
          className="role-btn secondary"
          onClick={() => onSelect("coach")}
        >
          I'm a Coach
        </button>
      </div>
    </div>
  );
}
