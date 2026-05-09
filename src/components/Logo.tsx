export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="شعار سيف العمارة"
    >
      {/* Outer geometric frame */}
      <rect x="2" y="2" width="76" height="76" stroke="var(--accent)" strokeWidth="1.5" fill="none" />

      {/* Inner diamond */}
      <rect
        x="14" y="14" width="52" height="52"
        stroke="var(--accent)" strokeWidth="0.8" fill="none"
        transform="rotate(45 40 40)"
        strokeOpacity="0.35"
      />

      {/* Building silhouette — abstract skyscraper */}
      {/* Main tower */}
      <rect x="30" y="24" width="20" height="34" fill="var(--accent)" opacity="0.9" />
      {/* Top spire */}
      <polygon points="40,12 35,26 45,26" fill="var(--accent)" />
      {/* Left wing */}
      <rect x="20" y="36" width="10" height="22" fill="var(--accent)" opacity="0.6" />
      {/* Right wing */}
      <rect x="50" y="36" width="10" height="22" fill="var(--accent)" opacity="0.6" />
      {/* Base / ground line */}
      <rect x="16" y="58" width="48" height="2" fill="var(--accent)" />
      {/* Windows on main tower */}
      <rect x="33" y="30" width="4" height="4" fill="#0a0a0a" opacity="0.7" />
      <rect x="43" y="30" width="4" height="4" fill="#0a0a0a" opacity="0.7" />
      <rect x="33" y="40" width="4" height="4" fill="#0a0a0a" opacity="0.7" />
      <rect x="43" y="40" width="4" height="4" fill="#0a0a0a" opacity="0.7" />
      {/* Window on left wing */}
      <rect x="22" y="42" width="4" height="4" fill="#0a0a0a" opacity="0.5" />
      {/* Window on right wing */}
      <rect x="54" y="42" width="4" height="4" fill="#0a0a0a" opacity="0.5" />
    </svg>
  );
}
