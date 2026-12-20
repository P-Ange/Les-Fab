export type CropAspectPreset = '16:10' | '4:3' | '1:1' | 'original';

export interface Size {
  width: number;
  height: number;
}

export interface CropOffset {
  x: number;
  y: number;
}

export interface SourceCropRect {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
}

export function resolveCropAspectRatio(
  preset: CropAspectPreset,
  naturalWidth: number,
  naturalHeight: number
): number {
  const safeW = Math.max(1, naturalWidth);
  const safeH = Math.max(1, naturalHeight);
  switch (preset) {
    case '16:10':
      return 16 / 10;
    case '4:3':
      return 4 / 3;
    case '1:1':
      return 1;
    case 'original':
    default:
      return safeW / safeH;
  }
}

/**
 * Computes frame dimensions that fit inside the preview viewport while matching
 * the requested aspect ratio exactly.
 */
export function computeFrameSize(
  aspectRatio: number,
  maxWidth: number,
  maxHeight: number
): Size {
  const safeRatio = Math.max(0.1, aspectRatio);
  const safeMaxW = Math.max(1, maxWidth);
  const safeMaxH = Math.max(1, maxHeight);

  let width = safeMaxW;
  let height = width / safeRatio;

  if (height > safeMaxH) {
    height = safeMaxH;
    width = height * safeRatio;
  }

  return {
    width: Math.round(width),
    height: Math.round(height),
  };
}

/**
 * Computes rendered image size so the image always covers the crop frame at zoom >= 1.
 */
export function computeCoverDimensions(
  naturalWidth: number,
  naturalHeight: number,
  frameWidth: number,
  frameHeight: number,
  zoom: number
): Size {
  const safeNatW = Math.max(1, naturalWidth);
  const safeNatH = Math.max(1, naturalHeight);
  const safeFrameW = Math.max(1, frameWidth);
  const safeFrameH = Math.max(1, frameHeight);
  const safeZoom = Math.min(4, Math.max(1, zoom));

  const baseScale = Math.max(safeFrameW / safeNatW, safeFrameH / safeNatH);
  const scale = baseScale * safeZoom;

  return {
    width: safeNatW * scale,
    height: safeNatH * scale,
  };
}

/**
 * Strictly clamps pan offsets so empty margins never appear inside the crop frame.
 */
export function clampCropOffset(
  offset: CropOffset,
  rendered: Size,
  frame: Size
): CropOffset {
  const maxX = Math.max(0, (rendered.width - frame.width) / 2);
  const maxY = Math.max(0, (rendered.height - frame.height) / 2);

  return {
    x: Math.min(maxX, Math.max(-maxX, offset.x)),
    y: Math.min(maxY, Math.max(-maxY, offset.y)),
  };
}

/**
 * Converts frame geometry, zoom, and pan offset back into source image pixel coordinates
 * suitable for CanvasRenderingContext2D.drawImage.
 */
export function computeSourceCropRect(params: {
  naturalWidth: number;
  naturalHeight: number;
  frameWidth: number;
  frameHeight: number;
  zoom: number;
  offsetX: number;
  offsetY: number;
}): SourceCropRect {
  const { naturalWidth, naturalHeight, frameWidth, frameHeight, zoom, offsetX, offsetY } =
    params;

  const rendered = computeCoverDimensions(
    naturalWidth,
    naturalHeight,
    frameWidth,
    frameHeight,
    zoom
  );
  const clamped = clampCropOffset(
    { x: offsetX, y: offsetY },
    rendered,
    { width: frameWidth, height: frameHeight }
  );

  const imageLeft = (frameWidth - rendered.width) / 2 + clamped.x;
  const imageTop = (frameHeight - rendered.height) / 2 + clamped.y;
  const scaleX = naturalWidth / rendered.width;
  const scaleY = naturalHeight / rendered.height;

  const sx = Math.max(0, Math.min(naturalWidth, -imageLeft * scaleX));
  const sy = Math.max(0, Math.min(naturalHeight, -imageTop * scaleY));
  const sw = Math.max(1, Math.min(naturalWidth - sx, frameWidth * scaleX));
  const sh = Math.max(1, Math.min(naturalHeight - sy, frameHeight * scaleY));

  return { sx, sy, sw, sh };
}

/**
 * Caps output canvas resolution while keeping the crop aspect ratio intact.
 */
export function computeOutputDimensions(
  cropWidth: number,
  cropHeight: number,
  maxDimension = 1600
): Size {
  const safeW = Math.max(1, cropWidth);
  const safeH = Math.max(1, cropHeight);
  const longest = Math.max(safeW, safeH);
  const scale = longest > maxDimension ? maxDimension / longest : 1;

  return {
    width: Math.max(1, Math.round(safeW * scale)),
    height: Math.max(1, Math.round(safeH * scale)),
  };
}
