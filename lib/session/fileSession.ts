/**
 * In-memory-only file session store.
 * Never persists file names, sizes, or bytes to localStorage, sessionStorage, or IndexedDB.
 */
export interface SessionFileItem {
  id: string;
  file: File;
  addedAt: number;
}

class InMemoryFileSession {
  private files: SessionFileItem[] = [];
  private resultBlob: Blob | null = null;
  private resultFileName: string | null = null;

  setFiles(files: File[]) {
    this.files = files.map((file, idx) => ({
      id: `${Date.now()}-${idx}`,
      file,
      addedAt: Date.now(),
    }));
  }

  getFiles(): SessionFileItem[] {
    return this.files;
  }

  setLastResult(blob: Blob, fileName: string) {
    this.resultBlob = blob;
    this.resultFileName = fileName;
  }

  getLastResult(): { blob: Blob; fileName: string } | null {
    if (!this.resultBlob || !this.resultFileName) return null;
    return { blob: this.resultBlob, fileName: this.resultFileName };
  }

  clear() {
    this.files = [];
    this.resultBlob = null;
    this.resultFileName = null;
  }
}

export const fileSession = new InMemoryFileSession();
