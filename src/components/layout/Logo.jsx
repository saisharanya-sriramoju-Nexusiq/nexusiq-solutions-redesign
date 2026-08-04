import { LOGO_URL } from "@/data/navigation";

/**
 * Renders the official NexusIQ Solutions logo exactly as provided.
 * Transparent background, original aspect ratio locked, no effects.
 * Height is constrained (default 44px); width scales proportionally.
 */
export default function Logo({ height = 50, className = "" }) {
  return (
    <span
      className={`inline-flex items-center ${className}`}
      style={{ height, lineHeight: 0 }}
    >
      <img
        src={LOGO_URL}
        alt="NexusIQ Solutions"
        height={height}
        style={{
          height: "100%",
          width: "auto",
          maxWidth: "none",
          objectFit: "contain",
          display: "block",
          filter: "brightness(0) invert(1)",
        }}
        draggable={false}
      />
    </span>
  );
}