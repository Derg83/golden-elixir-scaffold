import { useRef } from 'react';
import { usePdfEditorStore } from '@/stores/pdfEditorStore';
import type { TextBlock } from '@/types/pdf-editor';

const SCALE = 1.5;

function EditableBlock({
  block,
  isSelected,
  onSelect,
  onUpdate,
}: {
  block: TextBlock;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
}) {
  const divRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={divRef}
      contentEditable
      suppressContentEditableWarning
      onMouseDown={(e) => { e.stopPropagation(); onSelect(block.id); }}
      onInput={() => { if (divRef.current) onUpdate(block.id, divRef.current.innerText); }}
      style={{
        position: 'absolute',
        left: `${block.x * SCALE}px`,
        top: `${block.y * SCALE}px`,
        width: `${block.width * SCALE}px`,
        minHeight: `${block.height * SCALE}px`,
        fontSize: `${block.fontSize * SCALE}px`,
        fontFamily: block.fontFamily,
        fontWeight: block.fontWeight,
        fontStyle: block.fontStyle,
        textDecoration: block.textDecoration === 'underline' ? 'underline' : 'none',
        color: block.color,
        textAlign: block.textAlign,
        lineHeight: block.lineHeight,
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        cursor: 'text',
        outline: 'none',
        padding: '1px',
        boxSizing: 'border-box',
        border: isSelected ? '1.5px solid #3b82f6' : '1.5px solid transparent',
        borderRadius: '2px',
        background: isSelected ? 'rgba(59,130,246,0.06)' : 'transparent',
        zIndex: isSelected ? 10 : 1,
      }}
      dangerouslySetInnerHTML={{ __html: block.text.replace(/\n/g, '<br/>') }}
    />
  );
}

export function EditableDocument() {
  const { pages, currentPageIndex, selectedBlockId, setSelectedBlock, updateBlock } = usePdfEditorStore();
  const page = pages[currentPageIndex];
  if (!page) return null;

  const handleUpdate = (blockId: string, text: string) => {
    updateBlock(currentPageIndex, blockId, { text });
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="border-b border-gray-200 bg-white px-4 py-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Editor</p>
      </div>
      <div className="flex-1 overflow-auto">
        <div className="flex min-h-full items-start justify-center p-6">
          <div
            data-pdf-export-page
            className="relative shadow-xl"
            style={{
              width: `${page.width * SCALE}px`,
              height: `${page.height * SCALE}px`,
              background: 'white',
            }}
            onMouseDown={() => setSelectedBlock(null)}
          >
            {page.textBlocks.map((block) => (
              <EditableBlock
                key={block.id}
                block={block}
                isSelected={selectedBlockId === block.id}
                onSelect={setSelectedBlock}
                onUpdate={handleUpdate}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
