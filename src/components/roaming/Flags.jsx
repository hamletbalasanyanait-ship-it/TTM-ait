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

export function FlagRu() {
  return (
    <svg {...size}>
      <rect width="44" height="10" fill="#fff" />
      <rect y="10" width="44" height="10" fill="#0039a6" />
      <rect y="20" width="44" height="10" fill="#d52b1e" />
    </svg>
  );
}

export function FlagGe() {
  return (
    <svg {...size}>
      <rect width="44" height="30" fill="#fff" />
      <rect x="19" width="6" height="30" fill="#ff0000" />
      <rect y="12" width="44" height="6" fill="#ff0000" />
      <g fill="#ff0000">
        <path d="M8 4h2v4h4v2h-4v4H8v-4H4V8h4z" transform="scale(.8) translate(2 2)" />
        <path d="M8 4h2v4h4v2h-4v4H8v-4H4V8h4z" transform="scale(.8) translate(41 2)" />
        <path d="M8 4h2v4h4v2h-4v4H8v-4H4V8h4z" transform="scale(.8) translate(2 21)" />
        <path d="M8 4h2v4h4v2h-4v4H8v-4H4V8h4z" transform="scale(.8) translate(41 21)" />
      </g>
    </svg>
  );
}

export function FlagUa() {
  return (
    <svg {...size}>
      <rect width="44" height="15" fill="#0057b7" />
      <rect y="15" width="44" height="15" fill="#ffd700" />
    </svg>
  );
}

// country code -> flag component
export const flags = { it: FlagIt, ru: FlagRu, ge: FlagGe, ua: FlagUa };
