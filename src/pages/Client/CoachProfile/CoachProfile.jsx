import React from "react";
import "./CoachProfile.css";

export default function CoachProfile({
  coach = {
    name: "Coach Name",
    sport: "Sport",
    experience: "Experience",
    about: "About Text",
  },
  onConnect,
}) {
  return (
    <div className="cp-container">
      <div className="cp-wrapper">
        {/* Top Card */}
        <div className="cp-card">
          <div className="cp-top">
            <div className="cp-avatar" aria-hidden="true">
              <div className="cp-avatar-inner" />
            </div>

            <div className="cp-info">
              <div className="cp-name">{coach.name}</div>
              <div className="cp-sub">{coach.sport}</div>
              <div className="cp-sub">{coach.experience}</div>
            </div>
          </div>

          <button className="cp-connect" onClick={() => onConnect?.(coach)}>
            Connect
          </button>
        </div>

        {/* About Card */}
        <div className="cp-aboutCard">
          <div className="cp-aboutTitle">About</div>
          <div className="cp-aboutText">{coach.about}</div>
        </div>
      </div>
    </div>
  );
}
