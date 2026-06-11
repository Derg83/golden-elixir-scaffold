import { useCallback, useState } from 'react';
import { Upload, FileText } from 'lucide-react';
import { loadPdfPages } from '@/lib/pdf-utils';
import { usePdfEditorStore } from '@/stores/pdfEditorStore';

export function UploadDropzone() {
  const [dragging, setDragging] = useState(false);
  const { setPages, setPdfDoc, setLoading, setFileName } = usePdfEditorStore();

  const process = useCallback(
    async (file: File) => {
      if (!file || file.type !== 'application/pdf') return;
      setLoading(true);
      setFileName(file.name);
      try {
        const bytes = await file.arrayBuffer();
        const { pages, doc } = await loadPdfPages(bytes);
        setPages(pages);
        setPdfDoc(doc);
      } catch (e) {
        console.error('PDF load error', e);
      } finally {
        setLoading(false);
      }
    },
    [setLoading, setFileName, setPages, setPdfDoc]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) process(file);
    },
    [process]
  );

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) process(file);
  };

  return (
    <div className="flex h-full items-center justify-center bg-gray-50">
      <label
        className={`flex cursor-pointer flex-col items-center gap-4 rounded-2xl border-2 border-dashed p-16 transition-colors ${
          dragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50/50'
        }`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        <div className="rounded-full bg-blue-100 p-5">
          {dragging ? (
            <FileText className="h-10 w-10 text-blue-500" />
          ) : (
            <Upload className="h-10 w-10 text-blue-500" />
          )}
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-gray-800">Drop your PDF here</p>
          <p className="mt-1 text-sm text-gray-500">or click to browse files</p>
        </div>
        <input type="file" accept="application/pdf" className="hidden" onChange={onFileChange} />
      </label>
    </div>
  );
}
