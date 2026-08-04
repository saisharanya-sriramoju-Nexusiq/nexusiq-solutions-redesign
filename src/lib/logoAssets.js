import { useEffect, useState } from "react";
import { LOGO_URL } from "@/data/navigation";

/**
 * The uploaded source logo is a 1024x489 PNG with an *opaque* near-black
 * background (rgb ~9,8,8), not a truly transparent one. We cannot commit a
 * re-encoded binary to the repo, and blend-modes are off-limits, so we key the
 * background out client-side and crop a single tightened stacked variant
 * (Nexus wordmark + Q icon, with SOLUTIONS beneath) used by BOTH the navbar and
 * the footer — cropped straight from the high-res source so display size stays
 * well under native resolution (crisp on retina, no scaling filters).
 *
 * Source crop: x 61..963, y 128..344  -> 903 x 217.
 *   - trims the 127px top / 145px bottom background padding (the "tightened" stack)
 *   - left-aligned to the artwork's true left edge (flush with the grid, no indent)
 *   - internal Nexus-to-SOLUTIONS spacing preserved exactly (no distortion)
 *
 * The navbar renders this crop height-bound (40→52px); the footer renders it
 * width-bound at ~78% of the brand column.
 */

const STACK = { sx: 61, sy: 128, sw: 903, sh: 217 };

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

    // 2. Single tightened stacked crop.
    const stacked = document.createElement("canvas");
    stacked.width = STACK.sw;
    stacked.height = STACK.sh;
    stacked
      .getContext("2d")
      .drawImage(base, STACK.sx, STACK.sy, STACK.sw, STACK.sh, 0, 0, STACK.sw, STACK.sh);

    const blob = await new Promise((resolve) =>
      stacked.toBlob((b) => resolve(URL.createObjectURL(b)), "image/png")
    );
    return { nav: blob, footer: blob };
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