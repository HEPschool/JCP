const pdfAssets = new URL("../lib/pdfjs-6.2.108/", import.meta.url);

async function renderPoster(link) {
  const { getDocument, GlobalWorkerOptions } = await import(new URL("pdf.js", pdfAssets));
  GlobalWorkerOptions.workerSrc = new URL("pdf.worker.js", pdfAssets).href;
  const loadingTask = getDocument({
    url: link.href,
    cMapUrl: new URL("cmaps/", pdfAssets).href,
    standardFontDataUrl: new URL("standard_fonts/", pdfAssets).href,
    wasmUrl: new URL("wasm/", pdfAssets).href,
    iccUrl: new URL("iccs/", pdfAssets).href
  });

  try {
    const pdf = await loadingTask.promise;
    const page = await pdf.getPage(1);
    const { width, height } = page.getViewport({ scale: 1 });
    // Keep small print sharp while limiting the bitmap size on mobile.
    const viewport = page.getViewport({ scale: Math.min(2000 / width, 3000 / height) });
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    canvas.setAttribute("aria-hidden", "true");
    await page.render({ canvas, viewport }).promise;
    link.replaceChildren(canvas);
  } finally {
    await loadingTask.destroy();
  }
}

renderPoster(document.querySelector(".pdf-poster")).catch(error => {
  console.warn("Could not render the poster preview.", error);
});
