/**
 * NexusIQ Solutions logo — recreated as a transparent inline SVG.
 * No background rectangle, no filters, no blend modes.
 * White wordmark + cyan Q brandmark render exactly as authored and
 * inherit the background of whatever section they sit in (navbar, hero, footer).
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
        viewBox="0 0 300 120"
        height="100%"
        style={{ height: "100%", width: "auto", display: "block" }}
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Wordmark */}
        <text
          x="2"
          y="52"
          fontFamily="Inter, ui-sans-serif, system-ui, sans-serif"
          fontWeight="800"
          fontSize="52"
          letterSpacing="-1"
          fill="#FFFFFF"
        >
          Nexus
        </text>
        <text
          x="4"
          y="82"
          fontFamily="Inter, ui-sans-serif, system-ui, sans-serif"
          fontWeight="600"
          fontSize="13"
          letterSpacing="5.5"
          fill="#FFFFFF"
        >
          SOLUTIONS
        </text>

        {/* Q brandmark — to the right of Nexus, vertically centered with it */}
        <g transform="translate(252, 30)">
          <circle cx="0" cy="0" r="26" fill="none" stroke="#FFFFFF" strokeWidth="5" />
          <circle cx="0" cy="0" r="19" fill="#00A3FF" />
          <line
            x1="7"
            y1="7"
            x2="29"
            y2="29"
            stroke="#00A3FF"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </span>
  );
}