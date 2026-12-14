import {
  Document,
  HeadingLevel,
  ImageRun,
  Packer,
  PageBreak,
  Paragraph,
  TextRun,
} from 'docx';

export interface DocxSourcePage {
  pageNumber: number;
  textContent: string;
  imageBytes?: Uint8Array;
  width?: number;
  height?: number;
}

function dataUrlToUint8Array(dataUrl: string): Uint8Array {
  const base64 = dataUrl.replace(/^data:image\/[a-z]+;base64,/, '');
  if (typeof Buffer !== 'undefined') {
    return new Uint8Array(Buffer.from(base64, 'base64'));
  }
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Generates a true OOXML .docx Blob using the `docx` library (fixes F4 & F5).
 * Contains zero watermark lines.
 */
export async function createTrueDocxBlob(
  pages: Array<{
    pageNumber: number;
    textContent: string;
    dataUrl?: string;
    width?: number;
    height?: number;
  }>,
  includePageImages: boolean = false
): Promise<Blob> {
  const children: Paragraph[] = [];

  pages.forEach((page, pageIdx) => {
    const lines = (page.textContent || '')
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    if (lines.length > 0) {
      lines.forEach((line, lineIdx) => {
        const isLikelyHeading =
          lineIdx === 0 && line.length <= 80 && !/[.,;!?]$/.test(line);
        children.push(
          new Paragraph({
            heading: isLikelyHeading ? HeadingLevel.HEADING_2 : undefined,
            spacing: { after: 160 },
            children: [
              new TextRun({
                text: line,
                size: isLikelyHeading ? 28 : 22,
                bold: isLikelyHeading,
              }),
            ],
          })
        );
      });
    }

    const shouldEmbedImage = (includePageImages || lines.length === 0) && Boolean(page.dataUrl);
    if (shouldEmbedImage && page.dataUrl) {
      const imgBytes = dataUrlToUint8Array(page.dataUrl);
      const targetWidth = 560;
      const aspect =
        page.width && page.height && page.width > 0 ? page.height / page.width : 1.414;
      const targetHeight = Math.round(targetWidth * aspect);

      children.push(
        new Paragraph({
          spacing: { before: 120, after: 160 },
          children: [
            new ImageRun({
              type: 'jpg',
              data: imgBytes,
              transformation: {
                width: targetWidth,
                height: targetHeight,
              },
            }),
          ],
        })
      );
    }

    if (pageIdx < pages.length - 1) {
      children.push(new Paragraph({ children: [new PageBreak()] }));
    }
  });

  if (children.length === 0) {
    children.push(new Paragraph({ text: '' }));
  }

  const doc = new Document({
    sections: [
      {
        children,
      },
    ],
  });

  return Packer.toBlob(doc);
}
