import { useEffect, useRef } from 'react';
import { usePdfEditorStore } from '@/stores/pdfEditorStore';
import { renderPageToCanvas } from '@/lib/pdf-utils';
import { ScrollArea } from '@/components/ui/scroll-area';

const SCALE = 1.5;

export function CanvasPreview() {
  const { pdfDoc, currentPageIndex, pages } = usePdfEditorStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;
    renderPageToCanvas(pdfDoc, currentPageIndex, canvasRef.current, SCALE);
  }, [pdfDoc, currentPageIndex]);

  const page = pages[currentPageIndex];

  return (
    <div className="flex flex-1 flex-col overflow-hidden border-r border-gray-200 bg-gray-200">
      <div className="border-b border-gray-200 bg-white px-4 py-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Preview</p>
      </div>
      <ScrollArea className="flex-1">
        <div className="flex min-h-full items-start justify-center p-6">
          <div className="relative shadow-xl">
            <canvas
              ref={canvasRef}
              style={{
                display: 'block',
                width: page ? `${page.width * SCALE}px` : 'auto',
                height: page ? `${page.height * SCALE}px` : 'auto',
                background: 'white',
              }}
            />
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
