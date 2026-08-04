import { LOGO_URL } from "@/data/navigation";

/**
 * NexusIQ Solutions logo lockup.
 * The Q brandmark (provided transparent PNG) + the "NexusIQ Solutions"
 * wordmark rendered as white text so it is always visible on dark surfaces.
 */
export default function Logo({ height = 44, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} style={{ height, lineHeight: 0 }}>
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
        }}
        draggable={false}
      />
      <span className="whitespace-nowrap font-heading text-white" style={{ fontSize: height * 0.42, letterSpacing: "0.01em" }}>
        <span className="font-semibold tracking-tight">Nexus</span>
        <span className="font-semibold tracking-tight" style={{ color: "#16B8F5" }}>IQ</span>
        <span className="ml-1.5 font-light text-nexus-subtext" style={{ letterSpacing: "0.14em", textTransform: "uppercase", fontSize: height * 0.3 }}>
          Solutions
        </span>
      </span>
    </span>
  );
}