// src/TimeSlider.jsx
import React from "react";

export default function TimeSlider({ min, max, value, onChange }) {
  return (
    <input
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      style={{ position: "absolute", bottom: 10, right: 10, width: "200px" }}
    />
  );
}
