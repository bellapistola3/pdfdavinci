export interface PdfTextItemLike {
  str?: string;
  transform?: number[];
  width?: number;
  hasEOL?: boolean;
}

const NO_SPACE_BEFORE_REGEX = /^[,.;:!?)\]}»”"']/;
const NO_SPACE_AFTER_REGEX = /[(\[{«„"']$/;

/**
 * Cleans and merges PDF.js text items into natural lines without inserting
 * spurious spaces before punctuation (fixes F6: "Здравей , свят !" -> "Здравей, свят!").
 */
export function reconstructTextLinesFromItems(items: PdfTextItemLike[]): string {
  if (!items || items.length === 0) return '';

  const lines: string[] = [];
  let currentLine = '';
  let lastY: number | null = null;
  let lastEndX: number | null = null;

  for (const item of items) {
    const rawStr = item.str ?? '';
    const str = rawStr;
    const x = item.transform ? item.transform[4] : null;
    const y = item.transform ? Math.round(item.transform[5]) : null;
    const fontSize = item.transform ? Math.abs(item.transform[0]) || 10 : 10;

    if (lastY !== null && y !== null && Math.abs(y - lastY) > Math.max(5, fontSize * 0.6)) {
      if (currentLine.trim().length > 0) {
        lines.push(currentLine.trim());
      }
      currentLine = str.trimStart();
      lastEndX = x !== null && item.width !== undefined ? x + item.width : null;
    } else {
      const trimmedStr = str.trimStart();
      if (trimmedStr.length > 0) {
        if (currentLine.length === 0) {
          currentLine = trimmedStr;
        } else {
          const needsSpaceByGap =
            x !== null && lastEndX !== null ? x - lastEndX > fontSize * 0.18 : true;
          const startsWithPunct = NO_SPACE_BEFORE_REGEX.test(trimmedStr);
          const endsWithOpen = NO_SPACE_AFTER_REGEX.test(currentLine);

          if (
            !currentLine.endsWith(' ') &&
            !str.startsWith(' ') &&
            needsSpaceByGap &&
            !startsWithPunct &&
            !endsWithOpen
          ) {
            currentLine += ' ';
          }
          currentLine += trimmedStr;
        }
      }
      lastEndX = x !== null && item.width !== undefined ? x + item.width : null;
    }

    if (item.hasEOL) {
      if (currentLine.trim().length > 0) {
        lines.push(currentLine.trim());
      }
      currentLine = '';
      lastY = null;
      lastEndX = null;
    } else {
      lastY = y;
    }
  }

  if (currentLine.trim().length > 0) {
    lines.push(currentLine.trim());
  }

  // Final punctuation normalization pass for any embedded PDF tokens
  return lines
    .map((line) => line.replace(/\s+([,.;:!?)}\]])/g, '$1').replace(/([(\[{«„])\s+/g, '$1'))
    .join('\n');
}

export function formatExtractedDocumentText(
  pages: Array<{ pageNumber: number; textContent: string }>,
  includePageSeparators: boolean = true
): string {
  const totalPages = pages.length;
  return pages
    .map((p) => {
      const body = p.textContent || '[No embedded text layer detected on this page]';
      if (!includePageSeparators) return body;
      return `--- Page ${p.pageNumber} / ${totalPages} ---\n\n${body}`;
    })
    .join('\n\n');
}
