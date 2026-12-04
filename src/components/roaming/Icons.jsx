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

export function IconInternet() {
  return (
    <svg {...base}>
      <circle cx="24" cy="24" r="17" />
      <path d="M7 24h34M24 7c5 5 7 11 7 17s-2 12-7 17c-5-5-7-11-7-17s2-12 7-17Z" />
    </svg>
  );
}

export function IconSmsBubble() {
  return (
    <svg {...base}>
      <path d="M8 10h32a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H22l-8 7v-7H8a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2Z" />
      <path d="M15 20h18M15 26h11" />
    </svg>
  );
}

export function IconPlane() {
  return (
    <svg {...base}>
      <path d="M44 6 4 21l14 6 6 14 20-35Z" />
      <path d="M18 27 44 6" />
    </svg>
  );
}

export function IconSignal() {
  return (
    <svg {...base}>
      <path d="M6 18a26 26 0 0 1 36 0M12 25a17 17 0 0 1 24 0M18 32a8 8 0 0 1 12 0" />
      <circle cx="24" cy="39" r="2" fill="currentColor" />
    </svg>
  );
}

// feature id -> icon component
export const featureIcons = {
  calls: IconCall,
  internet: IconInternet,
  sms: IconSmsBubble,
};

export function IconArrow() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
      strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconChevron() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
      strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
