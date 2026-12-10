export interface WorkerTaskProgress {
  taskId: string;
  current: number;
  total: number;
  percentage: number;
}

export type WorkerErrorCode =
  | 'INVALID_FILE_TYPE'
  | 'CORRUPTED_PDF'
  | 'ENCRYPTED_PDF'
  | 'EMPTY_FILE'
  | 'OUT_OF_MEMORY'
  | 'CANCELLED'
  | 'UNKNOWN_ERROR';

export class PdfProcessingError extends Error {
  constructor(public code: WorkerErrorCode, message: string) {
    super(message);
    this.name = 'PdfProcessingError';
  }
}

export const MEMORY_WARNING_BYTES = 200 * 1024 * 1024; // 200 MB

export function getOptimalPoolConcurrency(): number {
  if (typeof navigator === 'undefined') return 2;
  const cores = navigator.hardwareConcurrency || 2;
  return Math.max(1, Math.min(4, cores));
}

export function checkFileMemoryGuard(fileSizeBytes: number): {
  ok: boolean;
  warning?: 'ABOVE_200MB' | 'EMPTY_FILE';
} {
  if (fileSizeBytes <= 0) {
    return { ok: false, warning: 'EMPTY_FILE' };
  }
  if (fileSizeBytes > MEMORY_WARNING_BYTES) {
    return { ok: true, warning: 'ABOVE_200MB' };
  }
  return { ok: true };
}
