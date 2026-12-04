// Small inline SVG flags for the «Լավագույն սակագները» block.
const size = { width: 44, height: 30, viewBox: "0 0 44 30", "aria-hidden": "true", focusable: "false" };

export function FlagIt() {
  return (
    <svg {...size}>
      <rect width="15" height="30" fill="#009246" />
      <rect x="15" width="14" height="30" fill="#fff" />
      <rect x="29" width="15" height="30" fill="#ce2b37" />
    </svg>
  );
}
