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
        className={`block w-full ${className}`}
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
          }}
        />
      )}
    </span>
  );
}