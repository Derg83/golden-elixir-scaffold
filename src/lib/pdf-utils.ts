import * as pdfjsLib from 'pdfjs-dist';
import type { TextItem } from 'pdfjs-dist/types/src/display/api';
import type { PdfPage, TextBlock } from '@/types/pdf-editor';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).href;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PDFDocumentProxy = any;

let blockCounter = 0;
const uid = () => `blk-${++blockCounter}-${Math.random().toString(36).slice(2, 6)}`;

function extractBlocks(items: TextItem[], pageHeight: number, pageIndex: number): TextBlock[] {
  const mapped = items
    .filter((item) => item.str.trim().length > 0)
    .map((item) => {
      const [a, b, , , ex, ey] = item.transform as number[];
      const fontSize = Math.max(1, Math.round(Math.sqrt(a * a + b * b)));
      return {
        text: item.str,
        x: ex,
        y: pageHeight - ey,
        width: Math.max(item.width ?? fontSize * item.str.length * 0.6, 4),
        height: fontSize * 1.25,
        fontSize,
        fontName: (item as TextItem & { fontName?: string }).fontName ?? 'sans-serif',
      };
    });

  if (!mapped.length) return [];
  mapped.sort((a, b) => a.y - b.y || a.x - b.x);

  // Group into lines
  const lines: typeof mapped[][] = [];
  let line = [mapped[0]];
  for (let i = 1; i < mapped.length; i++) {
    const cur = mapped[i];
    const prev = line[line.length - 1];
    if (Math.abs(cur.y - prev.y) < prev.height * 0.6) {
      line.push(cur);
    } else {
      lines.push(line);
      line = [cur];
    }
  }
  lines.push(line);

  // Group lines into paragraphs
  const paragraphs: typeof lines[] = [];
  let para = [lines[0]];
  for (let i = 1; i < lines.length; i++) {
    const prevBottom = para[para.length - 1][0].y + para[para.length - 1][0].height;
    const gap = lines[i][0].y - prevBottom;
    if (gap < para[para.length - 1][0].height * 1.8) {
      para.push(lines[i]);
    } else {
      paragraphs.push(para);
      para = [lines[i]];
    }
  }
  paragraphs.push(para);

  return paragraphs.map((pg) => {
    const flat = pg.flat();
    const text = pg.map((ln) => ln.map((i) => i.text).join('')).join('\n');
    const x = Math.min(...flat.map((i) => i.x));
    const y = Math.min(...flat.map((i) => i.y));
    const right = Math.max(...flat.map((i) => i.x + i.width));
    const bottom = Math.max(...flat.map((i) => i.y + i.height));
    const fontSize = Math.round(flat.reduce((s, i) => s + i.fontSize, 0) / flat.length);
    const fontName = flat[0].fontName;
    const isBold = /bold/i.test(fontName);
    const isItalic = /italic|oblique/i.test(fontName);

    return {
      id: uid(),
      pageIndex,
      text,
      x: Math.max(0, x),
      y: Math.max(0, y),
      width: right - x,
      height: bottom - y,
      fontSize: fontSize || 12,
      fontFamily: /serif/i.test(fontName) && !/sans/i.test(fontName) ? 'Georgia, serif' : 'Arial, sans-serif',
      fontWeight: isBold ? 'bold' : 'normal',
      fontStyle: isItalic ? 'italic' : 'normal',
      textDecoration: 'none',
      color: '#000000',
      textAlign: 'left',
      lineHeight: 1.35,
    } satisfies TextBlock;
  });
}

export async function loadPdfPages(bytes: ArrayBuffer): Promise<{ pages: PdfPage[]; doc: PDFDocumentProxy }> {
  const doc: PDFDocumentProxy = await pdfjsLib.getDocument({ data: bytes }).promise;
  const pages: PdfPage[] = [];

  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const vp = page.getViewport({ scale: 1 });

    // Render thumbnail at low scale
    const thumbVp = page.getViewport({ scale: 0.2 });
    const thumbCanvas = document.createElement('canvas');
    thumbCanvas.width = Math.round(thumbVp.width);
    thumbCanvas.height = Math.round(thumbVp.height);
    const thumbCtx = thumbCanvas.getContext('2d')!;
    await page.render({ canvasContext: thumbCtx, viewport: thumbVp }).promise;
    const thumbnailDataUrl = thumbCanvas.toDataURL('image/jpeg', 0.6);

    // Extract text
    const tc = await page.getTextContent();
    const items = tc.items.filter((it): it is TextItem => 'str' in it);
    const textBlocks = extractBlocks(items, vp.height, i - 1);

    pages.push({
      pageIndex: i - 1,
      width: vp.width,
      height: vp.height,
      thumbnailDataUrl,
      textBlocks,
    });
  }

  return { pages, doc };
}

export async function renderPageToCanvas(
  doc: PDFDocumentProxy,
  pageIndex: number,
  canvas: HTMLCanvasElement,
  scale = 1.5
) {
  const page = await doc.getPage(pageIndex + 1);
  const vp = page.getViewport({ scale });
  canvas.width = Math.round(vp.width);
  canvas.height = Math.round(vp.height);
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: ctx, viewport: vp }).promise;
  return { width: vp.width, height: vp.height };
}
