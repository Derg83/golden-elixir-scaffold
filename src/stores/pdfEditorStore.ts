import { create } from 'zustand';
import type { PdfPage, TextBlock } from '@/types/pdf-editor';

interface PdfEditorState {
  pages: PdfPage[];
  currentPageIndex: number;
  selectedBlockId: string | null;
  isLoading: boolean;
  fileName: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pdfDoc: any | null;
}

interface PdfEditorActions {
  setPages: (pages: PdfPage[]) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setPdfDoc: (doc: any) => void;
  setCurrentPage: (index: number) => void;
  setSelectedBlock: (id: string | null) => void;
  updateBlock: (pageIndex: number, blockId: string, updates: Partial<TextBlock>) => void;
  setLoading: (loading: boolean) => void;
  setFileName: (name: string) => void;
  reset: () => void;
}

const initial: PdfEditorState = {
  pages: [],
  currentPageIndex: 0,
  selectedBlockId: null,
  isLoading: false,
  fileName: '',
  pdfDoc: null,
};

export const usePdfEditorStore = create<PdfEditorState & PdfEditorActions>((set) => ({
  ...initial,

  setPages: (pages) => set({ pages }),
  setPdfDoc: (pdfDoc) => set({ pdfDoc }),
  setCurrentPage: (currentPageIndex) => set({ currentPageIndex, selectedBlockId: null }),
  setSelectedBlock: (selectedBlockId) => set({ selectedBlockId }),

  updateBlock: (pageIndex, blockId, updates) =>
    set((state) => ({
      pages: state.pages.map((p, i) =>
        i !== pageIndex
          ? p
          : {
              ...p,
              textBlocks: p.textBlocks.map((b) =>
                b.id === blockId ? { ...b, ...updates } : b
              ),
            }
      ),
    })),

  setLoading: (isLoading) => set({ isLoading }),
  setFileName: (fileName) => set({ fileName }),
  reset: () => set(initial),
}));
