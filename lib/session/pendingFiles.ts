/** In-memory handoff from the home dropzone to a tool page. Never written to storage. */
let pending: File[] = [];

export function setPendingFiles(files: File[]) {
  pending = files.slice();
}

export function takePendingFiles(): File[] {
  const next = pending;
  pending = [];
  return next;
}
