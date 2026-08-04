import { Image } from "@/components/ui/image";
import { LOGO_URL } from "@/data/navigation";

/**
 * Renders the official NexusIQ Solutions logo exactly as provided.
 * The source asset ships on a white background, so we present it on a
 * clean white lockup chip so it reads crisply on dark surfaces.
 */
export default function Logo({ height = 46, className = "" }) {
  return (
    <div
      className={`inline-flex items-center rounded-lg bg-white px-2.5 py-1.5 shadow-sm ${className}`}
      style={{ height }}
    >
      <Image
        src={LOGO_URL}
        alt="NexusIQ Solutions"
        fittingType="fit"
        className="h-full w-auto"
      />
    </div>
  );
}