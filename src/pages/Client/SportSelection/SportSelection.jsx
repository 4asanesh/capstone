import React, { useState } from "react";
import "./SportSelection.css";

export default function SportSelection({ onBack, onContinue }) {
  const [sport, setSport] = useState("");

  return (
    <div className="sport-container">
      <div className="sport-center">
        <h2 className="sport-title">
          Which sport are you looking for a coach in?
        </h2>

        <select className="sport-dropdown" value={sport} onChange={(e) => setSport(e.target.value)}>
          <option value="">Sport</option>
          <option value="football">Football</option>
          <option value="basketball">Basketball</option>
          <option value="tennis">Tennis</option>
          <option value="swimming">Swimming</option>
        </select>
      </div>

      <div className="sport-footer">
        <button className="back-btn" onClick={onBack}>
          Back
        </button>

        <button className="continue-btn" disabled={!sport} onClick={() => onContinue(sport)}>
          Continue
        </button>
      </div>
    </div>
  );
}
