import React from "react";
import "./Onboarding.css";

export default function Onboarding({ onGetStarted }) {
  return (
    <div className="onboarding-container">
      <div className="onboarding-content">
        <div className="logo-circle">Logo</div>

        <h2 className="title">
          Connecting athletes with the right coaches
        </h2>

        <p className="subtitle">
          Find, connect, and chat with coaches that match your goals
        </p>

        <button className="get-started-btn" onClick={onGetStarted}>
          Get Started
        </button>
      </div>
    </div>
  );
}
