import {getDocument, GlobalWorkerOptions, TextLayer} from "./vendor/pdfjs/build/pdf.min.mjs";
GlobalWorkerOptions.workerSrc = new URL("./vendor/pdfjs/build/pdf.worker.min.mjs", import.meta.url).href;
const surface = document.querySelector("#paper-surface");
const stack = document.querySelector("#paper-stack");
const position = document.querySelector("#paper-page");
const total = document.querySelector("#paper-total");
const prev = document.querySelector("#paper-prev");
const next = document.querySelector("#paper-next");
const zoom = document.querySelector("#paper-zoom");
const status = document.querySelector("#paper-status");
let loading, pdf, current = 1, lastWidth = 0, scrollFrame = 0;
const active = new Map();
const nearby = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!stack.contains(entry.target)) continue;
    if (entry.isIntersecting) renderPage(entry.target);
    else unload(entry.target);
  }
}, {root:surface, rootMargin:"100% 0px"});

function unload(sheet) {
  const job = active.get(sheet);
  if (!job) return;
  active.delete(sheet);
  job.render?.cancel();
  job.layer?.cancel();
  sheet.replaceChildren();
}

export function clear() {
  nearby.disconnect();
  for (const sheet of active.keys()) unload(sheet);
  cancelAnimationFrame(scrollFrame);
  scrollFrame = 0;
  pdf = null;
  loading?.destroy().catch(() => {});
  loading = null;
  stack.replaceChildren();
  total.textContent = "";
  current = 1;
  position.value = "1";
  prev.disabled = next.disabled = position.disabled = true;
  zoom.value = "1";
}

function syncPosition() {
  scrollFrame = 0;
  if (!stack.children.length) return;
  const top = surface.getBoundingClientRect().top + 20;
  let low = 0, high = stack.children.length - 1;
  while (low < high) {
    const mid = Math.floor((low + high + 1) / 2);
    if (stack.children[mid].getBoundingClientRect().top <= top) low = mid;
    else high = mid - 1;
  }
  current = low + 1;
  if (surface.scrollTop + surface.clientHeight >= surface.scrollHeight - 1) current = pdf.numPages;
  if (document.activeElement !== position) position.value = current;
  prev.disabled = current === 1;
  next.disabled = current === pdf.numPages;
  status.textContent = "Page " + current + " of " + pdf.numPages;
}
surface.addEventListener("scroll", () => {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(syncPosition);
}, {passive:true});

function jump(number, fraction = 0) {
  if (!stack.children.length) return;
  const target = Math.min(pdf.numPages, Math.max(1, Math.trunc(number) || current));
  const box = stack.children[target - 1].getBoundingClientRect();
  surface.scrollTop += box.top - surface.getBoundingClientRect().top - 16 + fraction * box.height;
  position.value = target;
  syncPosition();
}

function layout() {
  if (!stack.children.length || !surface.clientWidth) return;
  const box = stack.children[current - 1].getBoundingClientRect();
  const fraction = Math.max(0, (surface.getBoundingClientRect().top + 16 - box.top) / box.height);
  stack.style.width = Math.max(100, surface.clientWidth - 32) * Number(zoom.value) + "px";
  for (const sheet of active.keys()) unload(sheet);
  nearby.disconnect();
  for (const sheet of stack.children) nearby.observe(sheet);
  jump(current, fraction);
}

export async function openPaper(url) {
  clear();
  status.textContent = "Loading manuscript…";
  const task = getDocument({url, isEvalSupported:false, standardFontDataUrl:new URL("./vendor/pdfjs/standard_fonts/", import.meta.url).href});
  loading = task;
  try {
    const opened = await task.promise;
    if (loading !== task) return;
    pdf = opened;
    position.max = pdf.numPages;
    total.textContent = "/ " + pdf.numPages;
    position.disabled = false;
    const first = await pdf.getPage(1);
    if (loading !== task) return;
    const size = first.getViewport({scale:1});
    for (let number = 1; number <= pdf.numPages; number++) {
      const sheet = document.createElement("section");
      sheet.className = "paper-sheet";
      sheet.dataset.page = number;
      sheet.setAttribute("aria-label", "Page " + number);
      sheet.style.aspectRatio = size.width + " / " + size.height;
      stack.append(sheet);
    }
    surface.scrollTo(0,0);
    layout();
  } catch {
    if (loading === task) status.textContent = "The manuscript could not load. Use Open PDF above.";
  }
}

async function renderPage(sheet) {
  if (!pdf || active.has(sheet)) return;
  const job = {};
  active.set(sheet, job);
  try {
    const page = await pdf.getPage(Number(sheet.dataset.page));
    if (active.get(sheet) !== job) return;
    const original = page.getViewport({scale:1});
    const scale = stack.clientWidth / original.width;
    const viewport = page.getViewport({scale});
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden","true");
    canvas.width = Math.ceil(viewport.width * ratio);
    canvas.height = Math.ceil(viewport.height * ratio);
    const text = document.createElement("div");
    text.className = "textLayer";
    sheet.style.aspectRatio = original.width + " / " + original.height;
    sheet.style.setProperty("--total-scale-factor",scale);
    sheet.replaceChildren(canvas,text);
    job.render = page.render({canvas, viewport, transform:[ratio,0,0,ratio,0,0]});
    job.layer = new TextLayer({textContentSource:page.streamTextContent(),container:text,viewport});
    await Promise.all([job.render.promise, job.layer.render()]);
    if (active.get(sheet) !== job) return;
    const annotations = await page.getAnnotations();
    if (active.get(sheet) !== job) return;
    for (const annotation of annotations) {
      if (annotation.subtype !== "Link" || !annotation.rect) continue;
      const external = /^https?:\/\//i.test(annotation.url || "");
      if (!external && !annotation.dest) continue;
      const control = document.createElement(external ? "a" : "button");
      control.className = "pdf-link";
      if (external) {
        const address = new URL(annotation.url);
        control.setAttribute("aria-label", annotation.contentsObj?.str || "Open cited source at " + address.hostname);
        control.href = address.href;
        control.target = "_blank";
        control.rel = "noopener";
      } else {
        const doc = pdf;
        let dest, index;
        try {
          dest = typeof annotation.dest === "string" ? await doc.getDestination(annotation.dest) : annotation.dest;
          if (!dest) continue;
          index = typeof dest[0] === "number" ? dest[0] : await doc.getPageIndex(dest[0]);
        } catch {
          if (doc !== pdf || active.get(sheet) !== job) return;
          continue;
        }
        if (doc !== pdf || active.get(sheet) !== job) return;
        if (!Number.isInteger(index) || index < 0 || index >= doc.numPages) continue;
        control.setAttribute("aria-label", annotation.contentsObj?.str || "Go to page " + (index + 1));
        control.onclick = async () => {
          if (doc !== pdf || active.get(sheet) !== job) return;
          try {
            const target = await doc.getPage(index + 1);
            if (doc !== pdf || active.get(sheet) !== job) return;
            const view = target.getViewport({scale:1});
            const top = dest[1]?.name === "XYZ" ? dest[3]
              : ["FitH", "FitBH"].includes(dest[1]?.name) ? dest[2] : null;
            const fraction = Number.isFinite(top)
              ? Math.max(0, Math.min(1, view.convertToViewportPoint(0, top)[1] / view.height))
              : 0;
            jump(index + 1, fraction);
          } catch {
            if (doc === pdf && active.get(sheet) === job) {
              status.textContent = "This reference could not open. Use Open PDF above.";
            }
          }
        };
      }
      const [x1,y1,x2,y2] = viewport.convertToViewportRectangle(annotation.rect);
      Object.assign(control.style, {left:Math.min(x1,x2)+"px",top:Math.min(y1,y2)+"px",width:Math.abs(x2-x1)+"px",height:Math.abs(y2-y1)+"px"});
      sheet.append(control);
    }
  } catch {
    if (active.get(sheet) === job) sheet.textContent = "This page could not render. Use Open PDF above.";
  }
}

prev.onclick = () => jump(current - 1);
next.onclick = () => jump(current + 1);
position.onchange = () => jump(Number(position.value));
position.onkeydown = event => { if (event.key === "Enter") position.blur(); };
zoom.onchange = layout;
new ResizeObserver(() => {
  if (surface.clientWidth && lastWidth !== surface.clientWidth) {
    lastWidth = surface.clientWidth;
    layout();
  }
}).observe(surface);
