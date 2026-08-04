/**
 * NexusIQ Solutions logo — transparent vector rendition.
 *
 * No background, no blend modes, no filters, full opacity.
 * Scales crisply at any height; width follows the viewBox aspect ratio.
 * `height` constrains the render height (px); width is automatic.
 */
export default function Logo({ height = 44, className = "" }) {
  return (
    <span
      className={`inline-flex items-center ${className}`}
      style={{ height, lineHeight: 0 }}
      aria-label="NexusIQ Solutions"
      role="img"
    >
      <svg
        viewBox="0 0 290 76"
        height="100%"
        style={{ width: "auto", display: "block", overflow: "visible" }}
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Wordmark: Nexus */}
        <text
          x="4"
          y="48"
          fontFamily="Inter, system-ui, -apple-system, sans-serif"
          fontWeight="700"
          fontSize="60"
          fill="#FFFFFF"
          letterSpacing="-1"
        >
          Nexus
        </text>

        {/* Submark: SOLUTIONS */}
        <text
          x="6"
          y="71"
          fontFamily="Inter, system-ui, -apple-system, sans-serif"
          fontWeight="600"
          fontSize="12.5"
          fill="#FFFFFF"
          letterSpacing="4.6"
        >
          SOLUTIONS
        </text>

        {/* Magnifier / Q icon — vertically centered to the Nexus wordmark */}
        {/* Cyan lens */}
        <circle cx="250" cy="26" r="20" fill="#16B8F5" />
        {/* White rim, open at bottom-right (gap 30°–60°) */}
        <path
          d="M 262 46.78 A 24 24 0 1 1 270.78 38"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Cyan handle, diagonally down-right from the gap */}
        <line
          x1="267"
          y1="43"
          x2="287"
          y2="63"
          stroke="#16B8F5"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}