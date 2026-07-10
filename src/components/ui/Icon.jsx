// Set de iconos en línea (sin dependencias externas).
// Añade una nueva entrada aquí para usar Icon name="loQueSea" en cualquier sección.
const paths = {
  spark: "M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z",
  brain:
    "M9 3a3 3 0 00-3 3v.2A3 3 0 004 9v1a3 3 0 00-1 5.6V17a3 3 0 003 3h1M9 3a3 3 0 013 3v12a3 3 0 01-3 3M9 3v18M15 3a3 3 0 013 3v.2A3 3 0 0120 9v1a3 3 0 011 5.6V17a3 3 0 01-3 3h-1M15 3a3 3 0 00-3 3v12a3 3 0 003 3M15 3v18",
  message: "M4 4h16v12H8l-4 4V4z",
  calendar: "M4 6h16v14H4V6zM4 10h16M8 3v4M16 3v4",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 3",
  repeat: "M4 9a8 8 0 0113-6l3 3M20 15a8 8 0 01-13 6l-3-3M17 3v6h-6M7 21v-6h6",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7zM12 15a3 3 0 100-6 3 3 0 000 6z",
  chat: "M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z",
  link: "M9 17H7A5 5 0 017 7h2M15 7h2a5 5 0 010 10h-2M8 12h8",
  team: "M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M11 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",
  bolt: "M13 2L3 14h7l-1 8 11-14h-7l0-6z",
  target: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 17a5 5 0 100-10 5 5 0 000 10zM12 13a1 1 0 100-2 1 1 0 000 2z",
  growth: "M3 17l6-6 4 4 8-8M21 7v6M21 7h-6",
  invoice: "M6 2h9l5 5v15H6V2zM15 2v5h5M9 12h6M9 16h6",
  check: "M20 6L9 17l-5-5",
  quote: "M9 7H5a2 2 0 00-2 2v4a2 2 0 002 2h1v3l4-3h1V7a2 2 0 00-2-2zM19 7h-4a2 2 0 00-2 2v4a2 2 0 002 2h1v3l4-3h1V7a2 2 0 00-2-2z",
  arrowRight: "M5 12h14M13 6l6 6-6 6",
  chevronDown: "M6 9l6 6 6-6",
  play: "M8 5v14l11-7z",
};

export default function Icon({ name, size = 22, strokeWidth = 1.8, className = "" }) {
  const d = paths[name];
  if (!d) return null;

  const isFilled = name === "spark" || name === "bolt" || name === "play" || name === "quote";

  return (
    <svg
      className={`icon icon--${name} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isFilled ? "currentColor" : "none"}
      stroke={isFilled ? "none" : "currentColor"}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}
