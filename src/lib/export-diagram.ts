export type PngSizeMode = 'auto' | 'width' | 'height';

export interface PngSize {
  mode: PngSizeMode;
  /** Target pixels for the chosen dimension; ignored in `auto` mode. */
  value: number;
}

const AUTO_PNG_SCALE = 2;

function buildFileName(extension: string) {
  return `diagramtik-${new Date().toISOString().replace(/[:.]/g, '-')}.${extension}`;
}

export function downloadBlob(blob: Blob, extension: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = buildFileName(extension);
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function openBlobInNewTab(blob: Blob) {
  const url = URL.createObjectURL(blob);
  window.open(url, '_blank', 'noopener');
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

export function svgToBlob(svg: string): Blob {
  return new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
}

function utf8ToBase64(text: string): string {
  let binary = '';
  for (const byte of new TextEncoder().encode(text)) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function getSvgSize(svg: string) {
  const element = new DOMParser().parseFromString(svg, 'image/svg+xml').documentElement;
  const [, , width, height] = (element.getAttribute('viewBox') ?? '0 0 800 600').split(/[\s,]+/).map(Number);
  return { width: width || 800, height: height || 600 };
}

function resolveCanvasSize(svg: string, size: PngSize) {
  const { width, height } = getSvgSize(svg);
  const scale =
    size.mode === 'width' && size.value > 0
      ? size.value / width
      : size.mode === 'height' && size.value > 0
        ? size.value / height
        : AUTO_PNG_SCALE;
  return { svgWidth: width, svgHeight: height, width: Math.round(width * scale), height: Math.round(height * scale) };
}

/** Rasterizes the SVG through a canvas. Uses a data URL so the canvas is not tainted. */
export function svgToPngBlob(svg: string, size: PngSize, background: string): Promise<Blob> {
  const { svgWidth, svgHeight, width, height } = resolveCanvasSize(svg, size);
  const sizedSvg = svg.replace(/<svg([^>]*)>/, (_match, attributes: string) => {
    const cleaned = attributes.replace(/\s(width|height)="[^"]*"/g, '').replace(/max-width:[^;"]*;?/, '');
    return `<svg${cleaned} width="${svgWidth}" height="${svgHeight}">`;
  });

  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext('2d');
      if (!context) return reject(new Error('Canvas indisponível'));

      context.fillStyle = background;
      context.fillRect(0, 0, width, height);
      context.drawImage(image, 0, 0, width, height);
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Falha ao gerar PNG'))), 'image/png');
    };
    image.onerror = () => reject(new Error('Falha ao carregar o SVG para exportação'));
    image.src = `data:image/svg+xml;base64,${utf8ToBase64(sizedSvg)}`;
  });
}

export async function copyPngToClipboard(pngBlob: Promise<Blob>) {
  // Passing the promise keeps the user gesture valid in Safari.
  await navigator.clipboard.write([new ClipboardItem({ 'image/png': pngBlob })]);
}

export function downloadMmd(code: string) {
  downloadBlob(new Blob([code], { type: 'text/plain;charset=utf-8' }), 'mmd');
}
