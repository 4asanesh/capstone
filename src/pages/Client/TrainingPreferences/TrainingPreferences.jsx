import React, { useState } from "react";
import "./TrainingPreferences.css";

export default function TrainingPreferences({ onBack, onContinue }) {
  const [goal, setGoal] = useState("");
  const [level, setLevel] = useState("");

  const handleContinue = () => {
    onContinue({
      trainingGoal: goal,
      experienceLevel: level,
    });
  };

  return (
    <div className="tp-container">
      <div className="tp-center">
        <h2 className="tp-title">Your Training Preferences</h2>

        <div className="tp-box">
          <h4 className="tp-heading">Training Goal</h4>

          <label className="tp-option">
            <input
              type="radio"
              name="goal"
              value="Get fitter"
              onChange={(e) => setGoal(e.target.value)}
            />
            Get fitter
          </label>

          <label className="tp-option">
            <input
              type="radio"
              name="goal"
              value="Improve skills"
              onChange={(e) => setGoal(e.target.value)}
            />
            Improve skills
          </label>

          <label className="tp-option">
            <input
              type="radio"
              name="goal"
              value="Competition prep"
              onChange={(e) => setGoal(e.target.value)}
            />
            Competition prep
          </label>

          <hr className="tp-divider" />

          <h4 className="tp-heading">Experience Level</h4>

          <label className="tp-option">
            <input
              type="radio"
              name="level"
              value="Beginner"
              onChange={(e) => setLevel(e.target.value)}
            />
            Beginner
          </label>

          <label className="tp-option">
            <input
              type="radio"
              name="level"
              value="Intermediate"
              onChange={(e) => setLevel(e.target.value)}
            />
            Intermediate
          </label>

          <label className="tp-option">
            <input
              type="radio"
              name="level"
              value="Advanced"
              onChange={(e) => setLevel(e.target.value)}
            />
            Advanced
          </label>
        </div>
      </div>

      <div className="tp-footer">
        <button className="tp-back" onClick={onBack}>
          Back
        </button>

        <button
          className="tp-continue"
          disabled={!goal || !level}
          onClick={handleContinue}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
