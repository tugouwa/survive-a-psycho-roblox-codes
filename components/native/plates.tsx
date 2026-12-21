// Fan plates drawn in code, in the site's own palette ("stamped ledger night"):
// the round's dark corridor swept by its coral hunting beams. Flat fills only — these are drawings, not
// screenshots, and they carry no text.
const CORAL = "#ff6b5e";
const PALE = "#cdb6bf";

export function CorridorPlate({ alt }: { alt: string }) {
  return (
    <svg viewBox="0 0 800 450" role="img" aria-label={alt}>
      <rect width="800" height="450" fill="#1c1118" />
      <path d="M0 450 L260 120 L540 120 L800 450 Z" fill="#332029" />
      <path d="M0 0 L260 120 L260 330 L0 450 Z" fill="#2a1b23" />
      <path d="M800 0 L540 120 L540 330 L800 450 Z" fill="#231720" />
      <rect x="260" y="120" width="280" height="210" fill="#140d12" />
      <path d="M700 -20 L560 -20 L280 470 L400 470 Z" fill={CORAL} opacity="0.28" />
      <path d="M780 -20 L680 -20 L360 470 L450 470 Z" fill={CORAL} opacity="0.55" />
      <path d="M640 -20 L610 -20 L430 470 L478 470 Z" fill={CORAL} opacity="0.9" />
      <g stroke={PALE} opacity="0.16">
        <path d="M80 380 H240" />
        <path d="M120 420 H320" />
      </g>
      <circle cx="70" cy="72" r="30" fill="none" stroke={CORAL} strokeWidth="6" />
      <path d="M55 74 l10 10 l22 -24" fill="none" stroke={CORAL} strokeWidth="7" />
    </svg>
  );
}
