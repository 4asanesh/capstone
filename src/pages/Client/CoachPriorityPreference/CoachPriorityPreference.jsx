import React, { useMemo, useState } from "react";
import "./CoachPriorityPreference.css";

export default function CoachPriorityPreference({ onBack, onContinue }) {
  const initialItems = useMemo(
    () => [
      "Coach's experience",
      "Distance / location",
      "Price",
      "Availability",
    ],
    []
  );

  const [items, setItems] = useState(initialItems);
  const [dragIndex, setDragIndex] = useState(null);

  const moveItem = (from, to) => {
    if (from === to) return;
    setItems((prev) => {
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  };

  const handleDrop = (toIndex) => {
    if (dragIndex === null) return;
    moveItem(dragIndex, toIndex);
    setDragIndex(null);
  };

  return (
    <div className="io-container">
      <div className="io-center">
        <h2 className="io-title">Which is most important to you?</h2>
        <p className="io-subtitle">
          Order these by importance (top = most important)
        </p>

        <div className="io-card">
          <div className="io-cardTitle">Drag items to reorder</div>

          <div className="io-rankLabel">Most important</div>

          <div className="io-list">
            {items.map((label, index) => (
              <div
                key={label}
                className={`io-item ${dragIndex === index ? "isDragging" : ""}`}
                draggable
                onDragStart={() => setDragIndex(index)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDrop(index)}
                onDragEnd={() => setDragIndex(null)}
                role="button"
                tabIndex={0}
                title="Drag to reorder"
              >
                {label}
              </div>
            ))}
          </div>

          <div className="io-rankLabel">Least important</div>
        </div>
      </div>

      <div className="io-footer">
        <button className="io-back" onClick={onBack}>
          Back
        </button>

        <button
          className="io-continue"
          onClick={() => onContinue?.(items)}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
