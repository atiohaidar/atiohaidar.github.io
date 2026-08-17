// Pixelate Utility: Generates retro low-res pixelated versions of images using HTML5 Canvas

const pixelCache = new Map();

/**
 * Converts an image into a retro pixelated data URL.
 * @param {string} src - Path or URL to the source image
 * @param {number} size - Output display size (default: 48px)
 * @param {number} pixelGrid - Internal pixel grid resolution for low-res retro feel (default: 28px)
 * @returns {Promise<string>} Data URL or original src on fallback
 */
export function getPixelatedImageUrl(src, size = 48, pixelGrid = 28) {
  if (!src) return Promise.resolve(src);

  if (pixelCache.has(src)) {
    return Promise.resolve(pixelCache.get(src));
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      try {
        // Step 1: Draw low-res downsampled square to offscreen canvas
        const offCanvas = document.createElement('canvas');
        offCanvas.width = pixelGrid;
        offCanvas.height = pixelGrid;
        const offCtx = offCanvas.getContext('2d', { willReadFrequently: true });

        if (!offCtx) {
          resolve(src);
          return;
        }

        // Center square crop
        const naturalW = img.naturalWidth || img.width;
        const naturalH = img.naturalHeight || img.height;
        const minSide = Math.min(naturalW, naturalH);
        const sx = (naturalW - minSide) / 2;
        const sy = (naturalH - minSide) / 2;

        offCtx.imageSmoothingEnabled = false;
        offCtx.drawImage(img, sx, sy, minSide, minSide, 0, 0, pixelGrid, pixelGrid);

        // Step 2: Upscale back to targetSize with nearest-neighbor crisp edges
        const finalCanvas = document.createElement('canvas');
        finalCanvas.width = size;
        finalCanvas.height = size;
        const finalCtx = finalCanvas.getContext('2d');

        if (!finalCtx) {
          resolve(src);
          return;
        }

        finalCtx.imageSmoothingEnabled = false;
        // @ts-ignore
        if ('mozImageSmoothingEnabled' in finalCtx) finalCtx.mozImageSmoothingEnabled = false;
        // @ts-ignore
        if ('webkitImageSmoothingEnabled' in finalCtx) finalCtx.webkitImageSmoothingEnabled = false;
        // @ts-ignore
        if ('msImageSmoothingEnabled' in finalCtx) finalCtx.msImageSmoothingEnabled = false;

        finalCtx.drawImage(offCanvas, 0, 0, pixelGrid, pixelGrid, 0, 0, size, size);

        const dataUrl = finalCanvas.toDataURL('image/png');
        pixelCache.set(src, dataUrl);
        resolve(dataUrl);
      } catch (err) {
        // In case of canvas taint (e.g. file:// restriction) or error, fallback gracefully
        console.warn('Pixelate canvas fallback for:', src, err);
        resolve(src);
      }
    };

    img.onerror = () => {
      resolve(src);
    };

    img.src = src;
  });
}
