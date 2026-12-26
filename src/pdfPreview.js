// Draws page 1 of a PDF as a small JPEG and counts the pages, in the student's own browser.
// The PDF library is large, so it is only downloaded when someone actually shares a PDF.
// Returns null if anything goes wrong or takes too long: the upload then goes without a preview.
import workerUrl from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";

const WIDTH = 320;

async function draw(file) {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
  const task = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) });
  try {
    const pdf = await task.promise;
    const page = await pdf.getPage(1);
    const base = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({ scale: WIDTH / Math.max(base.width, base.height) });
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    await page.render({ canvas, viewport, background: "#ffffff" }).promise;
    const blob = await new Promise((done) => canvas.toBlob(done, "image/jpeg", 0.75));
    return { blob, pages: pdf.numPages };
  } finally {
    task.destroy();
  }
}

export default function pdfPreview(file) {
  const tooSlow = new Promise((done) => setTimeout(done, 8000, null));
  return Promise.race([draw(file).catch(() => null), tooSlow]);
}
