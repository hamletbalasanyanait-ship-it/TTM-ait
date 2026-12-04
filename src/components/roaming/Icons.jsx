// Inline SVG icons (stroke = currentColor) used by the Roaming page.
const base = {
  viewBox: "0 0 48 48",
  width: 48,
  height: 48,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
  focusable: "false",
};

export function IconCall() {
  return (
    <svg {...base}>
      <path d="M12 6h8l3 10-5 3a24 24 0 0 0 11 11l3-5 10 3v8a3 3 0 0 1-3 3C21 39 9 27 9 9a3 3 0 0 1 3-3Z" />
    </svg>
  );
}
