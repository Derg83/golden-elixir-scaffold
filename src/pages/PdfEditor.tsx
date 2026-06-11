import { useCallback, useEffect } from 'react';
import { toast } from 'sonner';
import { usePdfEditorStore } from '@/stores/pdfEditorStore';
import { UploadDropzone } from '@/components/pdf-editor/UploadDropzone';
import { ThumbnailSidebar } from '@/components/pdf-editor/ThumbnailSidebar';
import { CanvasPreview } from '@/components/pdf-editor/CanvasPreview';
import { EditableDocument } from '@/components/pdf-editor/EditableDocument';
import { FormattingToolbar } from '@/components/pdf-editor/FormattingToolbar';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Download, FileText, Loader2 } from 'lucide-react';

export default function PdfEditor() {
  const {
    pages,
    currentPageIndex,
    isLoading,
    fileName,
    setCurrentPage,
    setSelectedBlock,
    reset,
  } = usePdfEditorStore();

  const exportPdf = useCallback(async () => {
    if (!pages.length) return;
    toast.info('Generating PDF…');

    try {
      const [{ default: jsPDF }, { default: html2canvas }] = await Promise.all([
        import('jspdf'),
        import('html2canvas'),
      ]);

      const doc = new jsPDF({ unit: 'pt', compress: true });
      const totalPages = pages.length;

      for (let i = 0; i < totalPages; i++) {
        setCurrentPage(i);
        // Wait for React to re-render and canvas to update
        await new Promise((r) => setTimeout(r, 250));

        const pageEl = document.querySelector('[data-pdf-export-page]') as HTMLElement;
        if (!pageEl) continue;

        const canvas = await html2canvas(pageEl, {
          scale: 1,
          useCORS: true,
          backgroundColor: '#ffffff',
          removeContainer: true,
        });

        const imgData = canvas.toDataURL('image/jpeg', 0.92);
        const pdfW = doc.internal.pageSize.getWidth();
        const pdfH = (canvas.height / canvas.width) * pdfW;

        if (i > 0) doc.addPage();
        doc.addImage(imgData, 'JPEG', 0, 0, pdfW, pdfH);
      }

      const base = fileName.replace(/\.pdf$/i, '') || 'edited';
      doc.save(`${base}-edited.pdf`);
      toast.success('PDF exported!');
    } catch (err) {
      console.error(err);
      toast.error('Export failed — see console for details.');
    }
  }, [pages, fileName, setCurrentPage]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        exportPdf();
      }
      if (e.key === 'Escape') setSelectedBlock(null);
      if ((e.key === 'ArrowRight' || e.key === 'ArrowDown') && !isEditing(e))
        setCurrentPage(Math.min(currentPageIndex + 1, pages.length - 1));
      if ((e.key === 'ArrowLeft' || e.key === 'ArrowUp') && !isEditing(e))
        setCurrentPage(Math.max(currentPageIndex - 1, 0));
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [exportPdf, setSelectedBlock, currentPageIndex, pages.length, setCurrentPage]);

  const hasPages = pages.length > 0;

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white">
      {/* Header */}
      <header className="flex h-12 flex-shrink-0 items-center gap-3 border-b border-gray-200 bg-white px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded bg-blue-600">
            <FileText className="h-4 w-4 text-white" />
          </div>
          <span className="font-semibold text-gray-900">PDF Editor</span>
        </div>

        {hasPages && (
          <>
            <div className="mx-1 h-5 w-px bg-gray-200" />
            <span className="max-w-[200px] truncate text-sm text-gray-500">{fileName}</span>
            <div className="mx-1 h-5 w-px bg-gray-200" />

            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              disabled={currentPageIndex === 0}
              onClick={() => setCurrentPage(currentPageIndex - 1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="min-w-[72px] text-center text-sm tabular-nums text-gray-600">
              {currentPageIndex + 1} / {pages.length}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              disabled={currentPageIndex === pages.length - 1}
              onClick={() => setCurrentPage(currentPageIndex + 1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>

            <div className="flex-1" />

            <Button variant="ghost" size="sm" className="h-7 text-xs text-gray-500" onClick={reset}>
              Close
            </Button>
            <Button
              size="sm"
              className="h-7 gap-1.5 bg-blue-600 text-xs hover:bg-blue-700"
              onClick={exportPdf}
            >
              <Download className="h-3.5 w-3.5" />
              Export PDF
              <kbd className="ml-1 rounded bg-blue-500/40 px-1 py-0.5 font-mono text-[9px]">⌘S</kbd>
            </Button>
          </>
        )}
      </header>

      {/* Main */}
      {isLoading ? (
        <div className="flex flex-1 items-center justify-center gap-3 text-gray-600">
          <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
          Loading PDF…
        </div>
      ) : !hasPages ? (
        <UploadDropzone />
      ) : (
        <div className="flex flex-1 overflow-hidden">
          <ThumbnailSidebar />
          <CanvasPreview />
          <EditableDocument />
          <FormattingToolbar />
        </div>
      )}
    </div>
  );
}

function isEditing(e: KeyboardEvent) {
  const el = e.target as HTMLElement;
  return el.isContentEditable || el.tagName === 'INPUT' || el.tagName === 'TEXTAREA';
}
