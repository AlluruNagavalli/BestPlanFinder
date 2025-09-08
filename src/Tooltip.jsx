import React from "react";

export default function Tooltip({ point }) {
  if (!point) return null;

  return (
    <div
      style={{
        position: "absolute",
        pointerEvents: "none",
        background: "rgba(0,0,0,0.7)",
        color: "white",
        padding: "5px 10px",
        borderRadius: 4,
        top: 10,
        right: 10,
        zIndex: 100,
      }}
    >
      <div>Mobile Usage</div>
      <div>
        Location: ({point.x}, {point.y})
      </div>
      <div>Users: {point.usage}</div>
    </div>
  );
}
