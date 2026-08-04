import { LOGO_URL } from "@/data/navigation";

/**
 * Renders the official NexusIQ Solutions logo exactly as provided.
 * Transparent background, original aspect ratio locked, no effects.
 *
 * When `height` is numeric (navbar / mobile drawer), the logo is rendered at
 * integer pixel dimensions derived from the native asset (1024×485) so the
 * browser performs a single clean downscale with no fractional-pixel softening.
 * When `height` is null (footer), it fills the container height responsively.
 */
const NATIVE_W = 1024;
const NATIVE_H = 485;

export default function Logo({ height = 100, className = "" }) {
  const fixed = typeof height === "number";
  const displayW = fixed ? Math.round(height * NATIVE_W / NATIVE_H) : undefined;
  const displayH = fixed ? height : undefined;

  return (
    <span
      className={`inline-flex items-center ${className}`}
      style={{ height: displayH ?? "100%", lineHeight: 0 }}>
      
      <img
        src={LOGO_URL}
        alt="NexusIQ Solutions"
        width={displayW}
        height={displayH}
        draggable={false}
        style={{
          height: displayH ?? "100%",
          width: displayW ?? "auto",
          maxWidth: "none",
          objectFit: "contain",
          display: "block",
          imageRendering: "auto"
        }} className="rounded-md" />
      
    </span>);

}