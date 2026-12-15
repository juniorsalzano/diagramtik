const PNG_SCALE = 2;

function triggerDownload(href: string, fileName: string) {
  const anchor = document.createElement('a');
  anchor.href = href;
  anchor.download = fileName;
  anchor.click();
}

function buildFileName(extension: 'svg' | 'png') {
  return `diagramtik-${new Date().toISOString().replace(/[:.]/g, '-')}.${extension}`;
}

export function downloadSvg(svg: string) {
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
  triggerDownload(url, buildFileName('svg'));
  URL.revokeObjectURL(url);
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

/** Rasterizes the SVG through a canvas. Uses a data URL so the canvas is not tainted. */
export function downloadPng(svg: string, background = '#111827'): Promise<void> {
  const { width, height } = getSvgSize(svg);
  const sizedSvg = svg.replace(/<svg([^>]*)>/, (_match, attributes: string) => {
    const cleaned = attributes.replace(/\s(width|height)="[^"]*"/g, '').replace(/max-width:[^;"]*;?/, '');
    return `<svg${cleaned} width="${width}" height="${height}">`;
  });

  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = width * PNG_SCALE;
      canvas.height = height * PNG_SCALE;
      const context = canvas.getContext('2d');
      if (!context) return reject(new Error('Canvas indisponível'));

      context.fillStyle = background;
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => {
        if (!blob) return reject(new Error('Falha ao gerar PNG'));
        const url = URL.createObjectURL(blob);
        triggerDownload(url, buildFileName('png'));
        URL.revokeObjectURL(url);
        resolve();
      }, 'image/png');
    };
    image.onerror = () => reject(new Error('Falha ao carregar o SVG para exportação'));
    image.src = `data:image/svg+xml;base64,${utf8ToBase64(sizedSvg)}`;
  });
}
