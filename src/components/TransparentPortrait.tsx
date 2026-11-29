import React, { useEffect, useState } from 'react';

interface TransparentPortraitProps {
  src: string;
  alt: string;
  className?: string;
  onError?: () => void;
}

const processedPortraitCache = new Map<string, string>();
const inFlightPromises = new Map<string, Promise<string>>();

async function removeCutoutBackground(src: string): Promise<string> {
  const cached = processedPortraitCache.get(src);
  if (cached) return cached;

  const existingPromise = inFlightPromises.get(src);
  if (existingPromise) return existingPromise;

  const promise = new Promise<string>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const maxH = 720;
        const scale = img.height > maxH ? maxH / img.height : 1;
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          resolve(src);
          return;
        }

        ctx.drawImage(img, 0, 0, w, h);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;
        const total = w * h;

        // Detect pure-white cutout margins from corners
        const cornerOffsets = [0, w - 1, (h - 1) * w, h * w - 1];
        let cornerWhiteCount = 0;
        for (const ci of cornerOffsets) {
          const cp = ci * 4;
          if (data[cp + 3] < 24 || Math.min(data[cp], data[cp + 1], data[cp + 2]) >= 250) {
            cornerWhiteCount++;
          }
        }
        const strictWhiteCutout = cornerWhiteCount >= 3;
        const whiteFloor = strictWhiteCutout ? 250 : 242;
        const satCeiling = strictWhiteCutout ? 6 : 14;

        const isOuterWhite = (idx: number) => {
          const p = idx * 4;
          const a = data[p + 3];
          if (a < 24) return true;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          // Warm ivory/cream robes (e.g. Gaozong's imperial yellow-white silk) have R > B
          if (r - b >= 4) return false;
          return minC >= whiteFloor && maxC - minC <= satCeiling;
        };

        // 1. Edge-seeded BFS flood-fill (protects white garments touching only bottom center)
        const bgMask = new Uint8Array(total);
        const queue = new Int32Array(total);
        let qHead = 0;
        let qTail = 0;

        const trySeed = (x: number, y: number) => {
          const idx = y * w + x;
          if (!bgMask[idx] && isOuterWhite(idx)) {
            bgMask[idx] = 1;
            queue[qTail++] = idx;
          }
        };

        for (let x = 0; x < w; x++) {
          trySeed(x, 0);
        }
        for (let y = 0; y < h; y++) {
          trySeed(0, y);
          trySeed(w - 1, y);
        }
        // Seed bottom corners only if clearly white cutout margin
        for (let x = 0; x < Math.min(20, w); x++) {
          trySeed(x, h - 1);
          trySeed(w - 1 - x, h - 1);
        }

        while (qHead < qTail) {
          const idx = queue[qHead++];
          const x = idx % w;
          const y = (idx - x) / w;

          if (x > 0) {
            const n = idx - 1;
            if (!bgMask[n] && isOuterWhite(n)) {
              bgMask[n] = 1;
              queue[qTail++] = n;
            }
          }
          if (x + 1 < w) {
            const n = idx + 1;
            if (!bgMask[n] && isOuterWhite(n)) {
              bgMask[n] = 1;
              queue[qTail++] = n;
            }
          }
          if (y > 0) {
            const n = idx - w;
            if (!bgMask[n] && isOuterWhite(n)) {
              bgMask[n] = 1;
              queue[qTail++] = n;
            }
          }
          if (y + 1 < h) {
            const n = idx + w;
            if (!bgMask[n] && isOuterWhite(n)) {
              bgMask[n] = 1;
              queue[qTail++] = n;
            }
          }
        }

        // Fill only narrow enclosed gaps/notches (<= 14px) along shoulders & garments (y >= 48% height)
        const shoulderStartY = Math.floor(h * 0.48);
        for (let y = shoulderStartY; y < h; y++) {
          let x = 0;
          while (x < w) {
            if (!bgMask[y * w + x] && data[(y * w + x) * 4 + 3] >= 24) {
              x++;
              continue;
            }
            const gapStart = x;
            while (x < w && (bgMask[y * w + x] || data[(y * w + x) * 4 + 3] < 24)) {
              x++;
            }
            const gapEnd = x - 1;
            const gapWidth = gapEnd - gapStart + 1;
            if (gapStart > 0 && x < w && gapWidth <= 14) {
              for (let gx = gapStart; gx <= gapEnd; gx++) {
                bgMask[y * w + gx] = 0;
              }
            }
          }
        }

        // Apply transparency to background pixels
        for (let i = 0; i < total; i++) {
          if (bgMask[i]) {
            data[i * 4 + 3] = 0;
          }
        }

        // 2. Keep largest connected foreground component + upper/adjacent ornament pieces,
        //    removing detached bottom-corner watermarks or corner badges
        const compId = new Int32Array(total);
        const compSizes: number[] = [0];
        const compMaxY: number[] = [0];
        let currentComp = 0;

        for (let i = 0; i < total; i++) {
          if (data[i * 4 + 3] > 20 && compId[i] === 0) {
            currentComp++;
            let size = 0;
            let maxY = 0;
            let head = 0;
            let tail = 0;
            compId[i] = currentComp;
            queue[tail++] = i;

            while (head < tail) {
              const idx = queue[head++];
              size++;
              const x = idx % w;
              const y = (idx - x) / w;
              if (y > maxY) maxY = y;

              const neighbors = [
                x > 0 ? idx - 1 : -1,
                x + 1 < w ? idx + 1 : -1,
                y > 0 ? idx - w : -1,
                y + 1 < h ? idx + w : -1,
              ];
              for (const n of neighbors) {
                if (n >= 0 && compId[n] === 0 && data[n * 4 + 3] > 20) {
                  compId[n] = currentComp;
                  queue[tail++] = n;
                }
              }
            }
            compSizes.push(size);
            compMaxY.push(maxY);
          }
        }

        let mainComp = 1;
        let mainSize = 0;
        for (let c = 1; c < compSizes.length; c++) {
          if (compSizes[c] > mainSize) {
            mainSize = compSizes[c];
            mainComp = c;
          }
        }

        for (let i = 0; i < total; i++) {
          const c = compId[i];
          if (c > 0 && c !== mainComp) {
            const size = compSizes[c];
            const isSmallLowerCornerMark = size < mainSize * 0.25 && compMaxY[c] > h * 0.72;
            const isTinyNoise = size < 35;
            if (isSmallLowerCornerMark || isTinyNoise) {
              data[i * 4 + 3] = 0;
            }
          }
        }

        // 3. Gentle 1px neutral white-halo feathering (never turns ivory/cream shoulders translucent)
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            const idx = y * w + x;
            const p = idx * 4;
            if (data[p + 3] === 0) continue;

            const touchesBg =
              data[(idx - 1) * 4 + 3] === 0 ||
              data[(idx + 1) * 4 + 3] === 0 ||
              data[(idx - w) * 4 + 3] === 0 ||
              data[(idx + w) * 4 + 3] === 0;

            if (touchesBg) {
              const r = data[p];
              const g = data[p + 1];
              const b = data[p + 2];
              const minC = Math.min(r, g, b);
              const sat = Math.max(r, g, b) - minC;
              if (minC >= 244 && sat <= 6 && r - b < 4) {
                data[p + 3] = Math.round(data[p + 3] * 0.45);
              }
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);

        // 4. Trim transparent margins so wide canvases (e.g. Gaozong) auto-fit portrait proportions
        let minX = w;
        let minY = h;
        let maxX = -1;
        let maxY = -1;
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            if (data[(y * w + x) * 4 + 3] > 20) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        if (maxX <= minX || maxY <= minY) {
          resolve(src);
          return;
        }

        const cropW = maxX - minX + 1;
        const cropH = maxY - minY + 1;
        const outCanvas = document.createElement('canvas');
        outCanvas.width = cropW;
        outCanvas.height = cropH;
        const outCtx = outCanvas.getContext('2d');
        if (!outCtx) {
          resolve(src);
          return;
        }
        outCtx.drawImage(canvas, minX, minY, cropW, cropH, 0, 0, cropW, cropH);

        const resultUrl = outCanvas.toDataURL('image/png');
        processedPortraitCache.set(src, resultUrl);
        resolve(resultUrl);
      } catch {
        resolve(src);
      }
    };
    img.onerror = () => reject(new Error(`Failed to load portrait: ${src}`));
    img.src = src;
  }).finally(() => {
    inFlightPromises.delete(src);
  });

  inFlightPromises.set(src, promise);
  return promise;
}

export const TransparentPortrait: React.FC<TransparentPortraitProps> = ({
  src,
  alt,
  className = '',
  onError,
}) => {
  const [processedSrc, setProcessedSrc] = useState<string>(() => processedPortraitCache.get(src) || '');

  useEffect(() => {
    let active = true;
    const cached = processedPortraitCache.get(src);
    if (cached) {
      setProcessedSrc(cached);
      return;
    }

    removeCutoutBackground(src)
      .then((res) => {
        if (active) setProcessedSrc(res);
      })
      .catch(() => {
        if (active) {
          setProcessedSrc(src);
          onError?.();
        }
      });

    return () => {
      active = false;
    };
  }, [src, onError]);

  if (!processedSrc) {
    return null;
  }

  return (
    <img
      src={processedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={onError}
      className={className}
    />
  );
};
