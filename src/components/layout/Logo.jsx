import { useLogoUrls } from "@/lib/logoAssets";

/**
 * Renders the NexusIQ Solutions logo.
 *
 * variant="nav"    — horizontal lockup (wordmark + Q icon) for the navbar /
 *                   mobile drawer. Height is driven by the caller via className
 *                   (e.g. h-[40px] xl:h-[52px]); width follows the asset aspect.
 * variant="footer" — tightened stacked lockup for the footer. Fills the brand
 *                    column width (left-aligned to the artwork edge), height
 *                    follows.
 *
 * Both variants are transparent PNGs generated client-side from the high-res
 * source, so they render crisp at every display size (including retina).
 */
export default function Logo({ variant = "nav", className = "" }) {
  const urls = useLogoUrls();
  const src = urls?.[variant];
  const isFooter = variant === "footer";

  if (isFooter) {
    return (
      <span
        className={`block ${className}`}
        style={{ lineHeight: 0 }}
      >
        {src && (
          <img
            src={src}
            alt="NexusIQ Solutions"
            draggable={false}
            style={{
              display: "block",
              width: "100%",
              height: "auto",
              maxWidth: "100%",
            }}
          />
        )}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center ${className}`}
      style={{ lineHeight: 0 }}
    >
      {/* Interim: recolours the white-wordmark asset to flat navy #00165A until a navy logo file is supplied */}
      <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
        <filter id="nx-navy-logo" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0.0863  0 0 0 0 0.3529  0 0 0 1 0" />
        </filter>
      </svg>
      {src && (
        <img
          src={src}
          alt="NexusIQ Solutions"
          draggable={false}
          style={{
            display: "block",
            height: "100%",
            width: "auto",
            maxWidth: "none",
            imageRendering: "auto",
            filter: "url(#nx-navy-logo)",
          }}
        />
      )}
    </span>
  );
}