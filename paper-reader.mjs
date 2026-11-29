import {getDocument, GlobalWorkerOptions, TextLayer} from "./vendor/pdfjs/build/pdf.min.mjs";
GlobalWorkerOptions.workerSrc = new URL("./vendor/pdfjs/build/pdf.worker.min.mjs", import.meta.url).href;
const surface = document.querySelector("#paper-surface");
const sheet = document.querySelector("#paper-sheet");
const position = document.querySelector("#paper-page");
const total = document.querySelector("#paper-total");
const prev = document.querySelector("#paper-prev");
const next = document.querySelector("#paper-next");
const zoom = document.querySelector("#paper-zoom");
const status = document.querySelector("#paper-status");
let loading, pdf, rendering, layer, ticket = 0, current = 1, lastWidth = 0;

function cancelRender() {
  ticket++;
  rendering?.cancel();
  layer?.cancel();
  rendering = layer = null;
}

export function clear() {
  cancelRender();
  pdf = null;
  loading?.destroy().catch(() => {});
  loading = null;
  sheet.replaceChildren();
  sheet.removeAttribute("style");
  total.textContent = "";
  current = 1;
  position.value = "1";
  prev.disabled = next.disabled = position.disabled = true;
  zoom.value = "1";
}

export async function openPaper(url) {
  clear();
  status.textContent = "Loading manuscript…";
  const task = getDocument({url, standardFontDataUrl:new URL("./vendor/pdfjs/standard_fonts/", import.meta.url).href});
  loading = task;
  try {
    const opened = await task.promise;
    if (loading !== task) return;
    pdf = opened;
    position.max = pdf.numPages;
    total.textContent = "/ " + pdf.numPages;
    position.disabled = false;
    await display(1);
  } catch {
    if (loading === task) status.textContent = "The manuscript could not load. Use Open PDF above.";
  }
}

async function display(number) {
  if (!pdf) return;
  cancelRender();
  const request = ticket;
  current = Math.min(pdf.numPages, Math.max(1, Math.trunc(number) || current));
  position.value = current;
  prev.disabled = current === 1;
  next.disabled = current === pdf.numPages;
  status.textContent = "Rendering page " + current + "…";
  try {
    const page = await pdf.getPage(current);
    if (request !== ticket) return;
    const available = Math.max(100, surface.clientWidth - 32);
    const scale = available * Number(zoom.value) / page.getViewport({scale:1}).width;
    const viewport = page.getViewport({scale});
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden","true");
    canvas.width = Math.ceil(viewport.width * ratio);
    canvas.height = Math.ceil(viewport.height * ratio);
    const text = document.createElement("div");
    text.className = "textLayer";
    sheet.style.width = viewport.width + "px";
    sheet.style.height = viewport.height + "px";
    sheet.style.setProperty("--total-scale-factor",scale);
    sheet.replaceChildren(canvas,text);
    surface.scrollTo(0,0);
    rendering = page.render({canvas, viewport, transform:[ratio,0,0,ratio,0,0]});
    layer = new TextLayer({textContentSource:page.streamTextContent(),container:text,viewport});
    await Promise.all([rendering.promise, layer.render()]);
    if (ticket !== request) return;
    status.textContent = "Page " + current + " of " + pdf.numPages;
    const annotations = await page.getAnnotations();
    if (ticket !== request) return;
    for (const annotation of annotations) {
      if (annotation.subtype !== "Link" || !annotation.rect) continue;
      const external = /^https?:\/\//i.test(annotation.url || "");
      if (!external && !annotation.dest) continue;
      const control = document.createElement(external ? "a" : "button");
      control.className = "pdf-link";
      control.setAttribute("aria-label", annotation.contentsObj?.str || (external ? "Open cited source" : "Go to referenced page"));
      if (external) {
        control.href = annotation.url;
        control.target = "_blank";
        control.rel = "noopener";
      } else {
        control.onclick = async () => {
          const doc = pdf;
          const dest = typeof annotation.dest === "string" ? await doc.getDestination(annotation.dest) : annotation.dest;
          if (!dest) return;
          const index = typeof dest[0] === "number" ? dest[0] : await doc.getPageIndex(dest[0]);
          if (doc === pdf && request === ticket) display(index + 1);
        };
      }
      const [x1,y1,x2,y2] = viewport.convertToViewportRectangle(annotation.rect);
      Object.assign(control.style, {left:Math.min(x1,x2)+"px",top:Math.min(y1,y2)+"px",width:Math.abs(x2-x1)+"px",height:Math.abs(y2-y1)+"px"});
      sheet.append(control);
    }
  } catch {
    if (ticket === request) status.textContent = "This page could not render. Use Open PDF above.";
  }
}

prev.onclick = () => display(current - 1);
next.onclick = () => display(current + 1);
position.onchange = () => display(Number(position.value));
position.onkeydown = event => { if (event.key === "Enter") position.blur(); };
zoom.onchange = () => display(current);
new ResizeObserver(() => {
  if (surface.clientWidth && lastWidth !== surface.clientWidth) {
    lastWidth = surface.clientWidth;
    display(current);
  }
}).observe(surface);
