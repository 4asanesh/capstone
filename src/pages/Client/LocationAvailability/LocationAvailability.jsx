import React, { useMemo, useState } from "react";
import "./LocationAvailability.css";

export default function LocationAvailability({ onBack, onContinue }) {
  const cities = useMemo(() => ["Toronto", "Ottawa", "Mississauga", "Brampton"], []);

  const [city, setCity] = useState("Toronto");
  const [postalCode, setPostalCode] = useState("");
  const [availability, setAvailability] = useState({
    weekdays: false,
    weekends: false,
    flexible: false,
  });

  const toggle = (key) =>
    setAvailability((prev) => ({ ...prev, [key]: !prev[key] }));

  const canContinue =
    city.trim() !== "" &&
    postalCode.trim() !== "" &&
    (availability.weekdays || availability.weekends || availability.flexible);

  const handleContinue = () => {
    onContinue?.({
      location: city,
      postalCode,
      availability: Object.entries(availability)
        .filter(([, v]) => v)
        .map(([k]) => k),
    });
  };

  return (
    <div className="la-container">
      <div className="la-center">
        <h2 className="la-title">Location &amp; Availability</h2>

        <div className="la-box">
          <label className="la-label">Location</label>

          <div className="la-selectWrap">
            <select
              className="la-select"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            >
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <input
            className="la-input"
            placeholder="Postal Code"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
          />

          <hr className="la-divider" />

          <label className="la-label">Availability</label>

          <label className="la-check">
            <input
              type="checkbox"
              checked={availability.weekdays}
              onChange={() => toggle("weekdays")}
            />
            Weekdays
          </label>

          <label className="la-check">
            <input
              type="checkbox"
              checked={availability.weekends}
              onChange={() => toggle("weekends")}
            />
            Weekends
          </label>

          <label className="la-check">
            <input
              type="checkbox"
              checked={availability.flexible}
              onChange={() => toggle("flexible")}
            />
            Flexible
          </label>
        </div>
      </div>

      <div className="la-footer">
        <button className="la-back" onClick={onBack}>
          Back
        </button>

        <button className="la-continue" disabled={!canContinue} onClick={handleContinue}>
          Continue
        </button>
      </div>
    </div>
  );
}
