export type ImageExportFormat = 'jpeg' | 'png';
export type SupportedDpi = 72 | 150 | 300;

// Safe iOS Safari canvas pixel limit (~16.7 MP)
export const MAX_CANVAS_PIXELS = 16_000_000;

/**
 * Computes the safe render scale for a given PDF page size (in points, 72 pt/inch) and target DPI,
 * clamping automatically if width * height exceeds MAX_CANVAS_PIXELS.
 */
export function computeSafeDpiScale(
  pageWidthPt: number,
  pageHeightPt: number,
  dpi: SupportedDpi
): { scale: number; clamped: boolean; targetWidth: number; targetHeight: number } {
  const desiredScale = dpi / 72;
  const rawW = pageWidthPt * desiredScale;
  const rawH = pageHeightPt * desiredScale;
  const rawPixels = rawW * rawH;

  if (rawPixels > MAX_CANVAS_PIXELS) {
    const clampedScale = desiredScale * Math.sqrt(MAX_CANVAS_PIXELS / rawPixels);
    return {
      scale: clampedScale,
      clamped: true,
      targetWidth: Math.round(pageWidthPt * clampedScale),
      targetHeight: Math.round(pageHeightPt * clampedScale),
    };
  }

  return {
    scale: desiredScale,
    clamped: false,
    targetWidth: Math.round(rawW),
    targetHeight: Math.round(rawH),
  };
}
