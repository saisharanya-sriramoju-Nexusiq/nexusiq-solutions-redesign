import { useEffect, useState } from "react";
import { LOGO_URL } from "@/data/navigation";

/**
 * The uploaded source logo is a 1024x489 PNG with an *opaque* near-black
 * background (rgb ~9,8,8), not a truly transparent one. We cannot commit a
 * re-encoded binary to the repo, and blend-modes are off-limits, so we key the
 * background out client-side and crop two purpose-built transparent variants
 * directly from the high-res source (so display size never approaches native
 * resolution -> crisp on retina):
 *
 *   - nav:    the top lockup only (Nexus wordmark + Q icon), SOLUTIONS removed.
 *             Source region: x 61..960, y 128..283  -> 900 x 156.
 *   - footer: the full stacked artwork with the 127px top / 145px bottom
 *             background padding trimmed (the "tightened" stack), left-aligned
 *             to the artwork's left edge so it sits flush with the grid.
 *             Source region: x 61..963, y 128..344  -> 903 x 217.
 *
 * Results are memoized for the session.
 */

// Source crop coordinates (measured from the native asset).
const NAV = { sx: 61, sy: 128, sw: 900, sh: 156 };
const FOOTER = { sx: 61, sy: 128, sw: 903, sh: 217 };

let promise = null;

function build() {
  if (promise) return promise;
  promise = (async () => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = LOGO_URL;
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
    });

    const W = img.naturalWidth;
    const H = img.naturalHeight;

    // 1. Draw the source, then key out the near-black background.
    const base = document.createElement("canvas");
    base.width = W;
    base.height = H;
    const bctx = base.getContext("2d");
    bctx.drawImage(img, 0, 0);
    const imgData = bctx.getImageData(0, 0, W, H);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      let a;
      if (lum <= 14) a = 0; // background
      else if (lum >= 42) a = 255; // solid artwork (white wordmark / cyan icon)
      else a = Math.round(((lum - 14) / (42 - 14)) * 255); // anti-aliased edges
      d[i + 3] = a;
    }
    bctx.putImageData(imgData, 0, 0);

    const toBlob = (canvas) =>
      new Promise((resolve) =>
        canvas.toBlob((b) => resolve(URL.createObjectURL(b)), "image/png")
      );

    // 2. Nav variant — top lockup only.
    const nav = document.createElement("canvas");
    nav.width = NAV.sw;
    nav.height = NAV.sh;
    nav
      .getContext("2d")
      .drawImage(base, NAV.sx, NAV.sy, NAV.sw, NAV.sh, 0, 0, NAV.sw, NAV.sh);

    // 3. Footer variant — full artwork, padding trimmed.
    const footer = document.createElement("canvas");
    footer.width = FOOTER.sw;
    footer.height = FOOTER.sh;
    footer
      .getContext("2d")
      .drawImage(
        base,
        FOOTER.sx,
        FOOTER.sy,
        FOOTER.sw,
        FOOTER.sh,
        0,
        0,
        FOOTER.sw,
        FOOTER.sh
      );

    const [navUrl, footerUrl] = await Promise.all([toBlob(nav), toBlob(footer)]);
    return { nav: navUrl, footer: footerUrl };
  })().catch((err) => {
    promise = null;
    console.error("Logo asset processing failed:", err);
    return null;
  });
  return promise;
}

export function useLogoUrls() {
  const [urls, setUrls] = useState(null);
  useEffect(() => {
    let alive = true;
    build().then((u) => {
      if (alive) setUrls(u);
    });
    return () => {
      alive = false;
    };
  }, []);
  return urls;
}