import { usePdfEditorStore } from '@/stores/pdfEditorStore';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Toggle } from '@/components/ui/toggle';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlignLeft, AlignCenter, AlignRight, Bold, Italic, Underline } from 'lucide-react';
import type { TextBlock } from '@/types/pdf-editor';

const FONTS = [
  { label: 'Arial', value: 'Arial, sans-serif' },
  { label: 'Georgia', value: 'Georgia, serif' },
  { label: 'Times New Roman', value: '"Times New Roman", serif' },
  { label: 'Courier New', value: '"Courier New", monospace' },
  { label: 'Verdana', value: 'Verdana, sans-serif' },
  { label: 'Helvetica', value: 'Helvetica, sans-serif' },
];

export function FormattingToolbar() {
  const { pages, currentPageIndex, selectedBlockId, updateBlock } = usePdfEditorStore();

  const page = pages[currentPageIndex];
  const block = page?.textBlocks.find((b) => b.id === selectedBlockId);

  const update = (updates: Partial<TextBlock>) => {
    if (!block) return;
    updateBlock(currentPageIndex, block.id, updates);
  };

  return (
    <aside className="flex w-[220px] flex-shrink-0 flex-col border-l border-gray-200 bg-white">
      <div className="border-b border-gray-200 px-4 py-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Format</p>
      </div>

      {!block ? (
        <div className="flex flex-1 items-center justify-center p-4 text-center">
          <p className="text-sm text-gray-400">Select a text block to format it</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4 space-y-5">

          {/* Font family */}
          <div className="space-y-1.5">
            <Label className="text-xs text-gray-500">Font</Label>
            <Select
              value={block.fontFamily}
              onValueChange={(v) => update({ fontFamily: v })}
            >
              <SelectTrigger className="h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {FONTS.map((f) => (
                  <SelectItem key={f.value} value={f.value} className="text-xs">
                    {f.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Font size */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-gray-500">Size</Label>
              <span className="text-xs font-mono text-gray-700">{block.fontSize}pt</span>
            </div>
            <Slider
              min={6}
              max={72}
              step={1}
              value={[block.fontSize]}
              onValueChange={([v]) => update({ fontSize: v })}
              className="h-4"
            />
          </div>

          {/* Color */}
          <div className="space-y-1.5">
            <Label className="text-xs text-gray-500">Color</Label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={block.color}
                onChange={(e) => update({ color: e.target.value })}
                className="h-8 w-10 cursor-pointer rounded border border-gray-200 p-0.5"
              />
              <span className="font-mono text-xs text-gray-600">{block.color}</span>
            </div>
          </div>

          <Separator />

          {/* Bold / Italic / Underline */}
          <div className="space-y-1.5">
            <Label className="text-xs text-gray-500">Style</Label>
            <div className="flex gap-1">
              <Toggle
                size="sm"
                pressed={block.fontWeight === 'bold'}
                onPressedChange={(p) => update({ fontWeight: p ? 'bold' : 'normal' })}
                aria-label="Bold"
              >
                <Bold className="h-3.5 w-3.5" />
              </Toggle>
              <Toggle
                size="sm"
                pressed={block.fontStyle === 'italic'}
                onPressedChange={(p) => update({ fontStyle: p ? 'italic' : 'normal' })}
                aria-label="Italic"
              >
                <Italic className="h-3.5 w-3.5" />
              </Toggle>
              <Toggle
                size="sm"
                pressed={block.textDecoration === 'underline'}
                onPressedChange={(p) => update({ textDecoration: p ? 'underline' : 'none' })}
                aria-label="Underline"
              >
                <Underline className="h-3.5 w-3.5" />
              </Toggle>
            </div>
          </div>

          {/* Alignment */}
          <div className="space-y-1.5">
            <Label className="text-xs text-gray-500">Align</Label>
            <div className="flex gap-1">
              {(['left', 'center', 'right'] as const).map((a) => {
                const Icon = a === 'left' ? AlignLeft : a === 'center' ? AlignCenter : AlignRight;
                return (
                  <Toggle
                    key={a}
                    size="sm"
                    pressed={block.textAlign === a}
                    onPressedChange={() => update({ textAlign: a })}
                    aria-label={a}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </Toggle>
                );
              })}
            </div>
          </div>

          <Separator />

          {/* Line height */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-gray-500">Line height</Label>
              <span className="text-xs font-mono text-gray-700">{block.lineHeight.toFixed(2)}x</span>
            </div>
            <Slider
              min={1}
              max={3}
              step={0.05}
              value={[block.lineHeight]}
              onValueChange={([v]) => update({ lineHeight: v })}
              className="h-4"
            />
          </div>

        </div>
      )}
    </aside>
  );
}
