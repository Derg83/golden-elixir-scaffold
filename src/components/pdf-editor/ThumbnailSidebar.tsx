import { ScrollArea } from '@/components/ui/scroll-area';
import { usePdfEditorStore } from '@/stores/pdfEditorStore';

export function ThumbnailSidebar() {
  const { pages, currentPageIndex, setCurrentPage } = usePdfEditorStore();

  return (
    <aside className="flex w-[160px] flex-shrink-0 flex-col border-r border-gray-200 bg-gray-100">
      <div className="border-b border-gray-200 px-3 py-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Pages ({pages.length})
        </p>
      </div>
      <ScrollArea className="flex-1">
        <div className="flex flex-col gap-3 p-3">
          {pages.map((page, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i)}
              className={`group relative overflow-hidden rounded-md border-2 transition-all ${
                i === currentPageIndex
                  ? 'border-blue-500 shadow-md'
                  : 'border-transparent hover:border-gray-400'
              }`}
            >
              <img
                src={page.thumbnailDataUrl}
                alt={`Page ${i + 1}`}
                className="w-full bg-white"
                draggable={false}
              />
              <div
                className={`absolute inset-x-0 bottom-0 py-0.5 text-center text-[10px] font-medium transition-colors ${
                  i === currentPageIndex ? 'bg-blue-500 text-white' : 'bg-black/40 text-white'
                }`}
              >
                {i + 1}
              </div>
            </button>
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
}
