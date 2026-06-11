export interface TextBlock {
  id: string;
  pageIndex: number;
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontSize: number;
  fontFamily: string;
  fontWeight: 'normal' | 'bold';
  fontStyle: 'normal' | 'italic';
  textDecoration: 'none' | 'underline';
  color: string;
  textAlign: 'left' | 'center' | 'right';
  lineHeight: number;
}

export interface PdfPage {
  pageIndex: number;
  width: number;
  height: number;
  thumbnailDataUrl: string;
  textBlocks: TextBlock[];
}
