"use client";

import { useEffect, useRef, useState } from "react";
import { Download, FileArchive, FilePlus2, LoaderCircle, Trash2, XCircle } from "lucide-react";
import { FILE_LIMITS, hasCommonImageSignature, validateImageDimensions, validateZipMetadata } from "@/lib/file-validation";

type Entry = { id: string; file: File; url: string; blob?: Blob; outName?: string; status: string; progress: number };
type Props = { locale: "en" | "tr" | "ru" };

const words = {
  en: {
    upload: "Drop images or a ZIP file here, or click to choose",
    hint: "JPEG, PNG, WebP, GIF, BMP and ZIP archives. GIF and BMP cannot be re-encoded while preserving their format.",
    target: "Target size", force: "Process files already below the target", start: "Start compression", cancel: "Cancel processing",
    zip: "Download all as ZIP", clear: "Clear list", wait: "Processing…", pending: "Waiting", done: "Done",
    unsupported: "This format cannot be compressed in the browser while preserving its original format.",
    small: "Smallest result; target not reached", failed: "Could not process this image", cancelled: "Cancelled",
    download: "Download", remove: "Remove", local: "All processing happens in your browser. Files are never uploaded.",
    error: "Could not read this file or ZIP archive. Check its format and size.",
  },
  tr: {
    upload: "Görselleri veya ZIP dosyasını buraya bırak ya da seç",
    hint: "JPEG, PNG, WebP, GIF, BMP ve ZIP arşivleri. GIF ve BMP, özgün formatı korunarak tarayıcıda yeniden kodlanamaz.",
    target: "Hedef boyut", force: "Hedef boyutun altındaki dosyaları da işle", start: "Sıkıştırmayı başlat", cancel: "İşlemi iptal et",
    zip: "Tümünü ZIP indir", clear: "Listeyi temizle", wait: "İşleniyor…", pending: "Bekliyor", done: "Tamamlandı",
    unsupported: "Bu format, özgün biçimi korunarak tarayıcıda sıkıştırılamıyor.",
    small: "En düşük boyut elde edildi; hedefe ulaşılamadı", failed: "Görsel işlenemedi", cancelled: "İptal edildi",
    download: "İndir", remove: "Kaldır", local: "Tüm işlemler tarayıcında yapılır. Dosyalar sunucuya yüklenmez.",
    error: "Dosya veya ZIP arşivi okunamadı. Formatını ve boyutunu kontrol et.",
  },
  ru: {
    upload: "Перетащите изображения или ZIP-файл сюда либо нажмите для выбора",
    hint: "JPEG, PNG, WebP, GIF, BMP и ZIP-архивы. GIF и BMP нельзя перекодировать с сохранением исходного формата.",
    target: "Целевой размер", force: "Обрабатывать файлы, которые уже меньше целевого размера", start: "Начать сжатие", cancel: "Отменить обработку",
    zip: "Скачать всё в ZIP", clear: "Очистить список", wait: "Обработка…", pending: "Ожидание", done: "Готово",
    unsupported: "Этот формат нельзя сжать в браузере с сохранением исходного формата.",
    small: "Получен минимальный размер; целевой размер не достигнут", failed: "Не удалось обработать изображение", cancelled: "Отменено",
    download: "Скачать", remove: "Удалить", local: "Вся обработка выполняется в браузере. Файлы никуда не загружаются.",
    error: "Не удалось прочитать файл или ZIP-архив. Проверьте формат и размер.",
  },
};
const fmt = (n: number) => n < 1048576 ? Math.round(n / 1024) + " KB" : (n / 1048576).toFixed(2) + " MB";
const imageTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/bmp"]);
const imageMimeByExtension: Record<string, string> = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", bmp: "image/bmp" };
function imageMime(file: File) {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  return imageTypes.has(file.type) ? file.type : imageMimeByExtension[extension] ?? "";
}
function safeName(value: string) {
  return value.split(/[\\/]/).pop()?.split("").filter((character) => character.charCodeAt(0) >= 32).join("").trim() || "image";
}
function outputExtension(mime: string) {
  return mime === "image/jpeg" ? "jpg" : mime === "image/png" ? "png" : "webp";
}
async function decode(file: Blob) {
  if (typeof createImageBitmap !== "function") throw new Error("image-decoder-unavailable");
  const bitmap = await createImageBitmap(file);
  if (!validateImageDimensions(bitmap.width, bitmap.height).ok) { bitmap.close(); throw new Error("image-pixels"); }
  return bitmap;
}
async function encode(bitmap: ImageBitmap, scale: number, quality: number, mime: string) {
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width; canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("canvas-context");
  context.imageSmoothingEnabled = true; context.imageSmoothingQuality = "high";
  if (mime === "image/jpeg") { context.fillStyle = "#fff"; context.fillRect(0, 0, width, height); }
  context.drawImage(bitmap, 0, 0, width, height);
  try {
    const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob((value) => value ? resolve(value) : reject(new Error("canvas-encode")), mime, quality));
    if (blob.type !== mime) throw new Error("format-not-supported");
    return blob;
  } finally { canvas.width = 0; canvas.height = 0; }
}
function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob); const anchor = document.createElement("a");
  anchor.href = url; anchor.download = filename; anchor.style.display = "none";
  document.body.appendChild(anchor); anchor.click(); anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 15000);
}

export function ImageCompressorWorkspace({ locale }: Props) {
  const t = words[locale];
  const [items, setItems] = useState<Entry[]>([]);
  const itemsRef = useRef<Entry[]>([]);
  const cancelRef = useRef(false);
  const [target, setTarget] = useState(7);
  const [force, setForce] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [zipBusy, setZipBusy] = useState(false);

  useEffect(() => { itemsRef.current = items; }, [items]);
  useEffect(() => () => itemsRef.current.forEach((item) => URL.revokeObjectURL(item.url)), []);

  const add = async (incoming: FileList | File[]) => {
    if (busy) return;
    setError("");
    const pending: Entry[] = [];
    let pendingBytes = itemsRef.current.reduce((sum, item) => sum + item.file.size, 0);
    try {
      for (const file of Array.from(incoming)) {
        const isZip = file.name.toLowerCase().endsWith(".zip") || ["application/zip", "application/x-zip-compressed"].includes(file.type);
        if (isZip) {
          if (file.size <= 0 || file.size > FILE_LIMITS.zipBytes) throw new Error("zip-size");
          const JSZip = (await import("jszip")).default;
          const archive = await JSZip.loadAsync(file);
          const entries = Object.values(archive.files).filter((entry) => !entry.dir);
          const expanded = entries.reduce((sum, entry) => sum + Number((entry as unknown as { _data?: { uncompressedSize?: number } })._data?.uncompressedSize ?? 0), 0);
          if (!validateZipMetadata(file, entries.length, expanded).ok) throw new Error("zip-limits");
          const images = entries.filter((entry) => ["jpg", "jpeg", "png", "webp", "gif", "bmp"].includes(entry.name.split(".").pop()?.toLowerCase() ?? ""));
          if (images.length > FILE_LIMITS.zipImageEntries) throw new Error("zip-count");
          for (const entry of images) {
            const blob = await entry.async("blob");
            if (blob.size <= 0 || blob.size > FILE_LIMITS.imageBytes || !(await hasCommonImageSignature(blob))) throw new Error("image-signature");
            const bitmap = await decode(blob); bitmap.close();
            const fileName = safeName(entry.name);
            const extension = fileName.split(".").pop()?.toLowerCase() ?? "";
            const extracted = new File([blob], fileName, { type: imageMimeByExtension[extension] ?? blob.type });
            pendingBytes += extracted.size;
            pending.push({ id: crypto.randomUUID(), file: extracted, url: URL.createObjectURL(extracted), status: t.pending, progress: 0 });
          }
        } else {
          const resolvedType = imageMime(file);
          if (!resolvedType || file.size <= 0 || file.size > FILE_LIMITS.imageBytes) throw new Error("image-type-or-size");
          if (!(await hasCommonImageSignature(file))) throw new Error("image-signature");
          const bitmap = await decode(file); bitmap.close();
          pendingBytes += file.size;
          const normalizedFile = file.type === resolvedType ? file : new File([file], file.name, { type: resolvedType });
          pending.push({ id: crypto.randomUUID(), file: normalizedFile, url: URL.createObjectURL(normalizedFile), status: t.pending, progress: 0 });
        }
        if (itemsRef.current.length + pending.length > FILE_LIMITS.zipImageEntries || pendingBytes > FILE_LIMITS.zipExpandedBytes) throw new Error("queue-limits");
      }
      setItems((current) => [...current, ...pending]);
    } catch {
      pending.forEach((item) => URL.revokeObjectURL(item.url)); setError(t.error);
    }
  };

  const updateEntry = (id: string, patch: Partial<Entry>) => setItems((current) => current.map((item) => item.id === id ? { ...item, ...patch } : item));

  const process = async () => {
    const queue = itemsRef.current;
    if (!queue.length || busy) return;
    cancelRef.current = false; setBusy(true); setError("");
    const safeTarget = Number.isFinite(target) ? Math.min(100, Math.max(0.2, target)) : 7;
    const targetBytes = safeTarget * 1048576;
    try {
      for (const item of queue) {
        if (cancelRef.current) break;
        if (item.blob) continue;
        updateEntry(item.id, { status: t.wait, progress: 0 });
        let bitmap: ImageBitmap | null = null;
        try {
          const sourceMime = imageMime(item.file);
          if (sourceMime === "image/gif" || sourceMime === "image/bmp") { updateEntry(item.id, { status: t.unsupported }); continue; }
          if (item.file.size <= targetBytes && !force) {
            updateEntry(item.id, { status: t.done, blob: item.file, outName: safeName(item.file.name), progress: 100 }); continue;
          }
          bitmap = await decode(item.file);
          let scale = 1; let best: Blob | null = null;
          const isPng = sourceMime === "image/png";
          for (let attempt = 0; attempt < 8 && !best && !cancelRef.current; attempt++) {
            let low = 0.3; let high = 0.95; let candidate: Blob | null = null;
            const iterations = isPng ? 1 : 7;
            for (let iteration = 0; iteration < iterations && !cancelRef.current; iteration++) {
              const quality = isPng ? 1 : (low + high) / 2;
              const output = await encode(bitmap, scale, quality, sourceMime);
              updateEntry(item.id, { progress: Math.min(96, Math.round(((attempt * iterations + iteration + 1) / (8 * iterations)) * 100)) });
              if (output.size <= targetBytes) { candidate = output; if (!isPng) low = quality; else break; }
              else if (!isPng) high = quality;
            }
            if (candidate) best = candidate;
            else scale *= isPng ? 0.8 : 0.75;
            if (scale < 0.08) break;
          }
          if (cancelRef.current) updateEntry(item.id, { status: t.cancelled, progress: 0 });
          else {
            let result = best; let status = t.done;
            if (!result) { result = await encode(bitmap, Math.max(0.05, scale), isPng ? 1 : 0.3, sourceMime); status = t.small; }
            if (item.file.size <= targetBytes && result.size >= item.file.size) result = item.file;
            const originalName = safeName(item.file.name);
            const dot = originalName.lastIndexOf(".");
            const base = (dot > 0 ? originalName.slice(0, dot) : originalName) || "image";
          }
        } catch { updateEntry(item.id, { status: t.failed, progress: 0 }); }
        finally { bitmap?.close(); }
      }
    } finally { setBusy(false); }
  };

  const downloadAll = async () => {
    const ready = itemsRef.current.filter((item) => item.blob);
    if (!ready.length || zipBusy) return;
    setZipBusy(true);
    try {
      const JSZip = (await import("jszip")).default; const archive = new JSZip();
      ready.forEach((item, index) => archive.file(`${String(index + 1).padStart(2, "0")}-${safeName(item.outName || item.file.name)}`, item.blob!));
      downloadBlob(await archive.generateAsync({ type: "blob" }), "raykit-compressed-images.zip");
    } catch { setError(t.error); }
    finally { setZipBusy(false); }
  };
  const removeItem = (id: string) => {
    const item = itemsRef.current.find((entry) => entry.id === id);
    if (item) URL.revokeObjectURL(item.url);
    setItems((current) => current.filter((entry) => entry.id !== id));
  };
  const clear = () => { cancelRef.current = true; itemsRef.current.forEach((item) => URL.revokeObjectURL(item.url)); setItems([]); };

  return <div className="workspace-card image-workspace">
    <div role="button" tabIndex={busy ? -1 : 0} aria-label={t.upload} aria-disabled={busy}
      className={`pdf-upload image-compressor-upload${isDragging ? " is-dragging" : ""}`}
      onClick={(event) => { if (!busy && !(event.target instanceof HTMLInputElement)) event.currentTarget.querySelector<HTMLInputElement>('input[type="file"]')?.click(); }}
      onKeyDown={(event) => { if (!busy && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); event.currentTarget.querySelector<HTMLInputElement>('input[type="file"]')?.click(); } }}
      onDragEnterCapture={(event) => { event.preventDefault(); event.stopPropagation(); if (!busy) setIsDragging(true); }}
      onDragOverCapture={(event) => { event.preventDefault(); event.stopPropagation(); if (!busy) event.dataTransfer.dropEffect = "copy"; }}
      onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsDragging(false); }}
      onDropCapture={(event) => { event.preventDefault(); event.stopPropagation(); setIsDragging(false); if (!busy && event.dataTransfer.files.length) void add(event.dataTransfer.files); }}>
      <FilePlus2 size={26} /><strong>{t.upload}</strong><span>{t.hint}</span>
      <input type="file" multiple accept="image/jpeg,image/png,image/webp,image/gif,image/bmp,.zip,application/zip,application/x-zip-compressed" disabled={busy}
        onChange={(event) => { if (event.target.files) void add(event.target.files); event.currentTarget.value = ""; }} />
    </div>
    <div className="pdf-settings">
      <label>{t.target} (MB)<input type="number" min="0.2" max="100" step="0.5" value={target} disabled={busy} onChange={(event) => setTarget(Number(event.target.value))} /></label>
      <label className="image-check"><input type="checkbox" checked={force} disabled={busy} onChange={(event) => setForce(event.target.checked)} />{t.force}</label>
    </div>
    {items.map((item) => <div className="pdf-file-row" key={item.id}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.url} alt="" width="42" height="42" style={{ objectFit: "cover", borderRadius: 6 }} />
      <span className="image-compressor-file-info">{item.file.name}<small style={{ display: "block" }}>{fmt(item.file.size)}{item.blob ? " → " + fmt(item.blob.size) : ""}</small>
        <span className="image-compressor-progress" aria-label={`${item.progress}%`}><span style={{ width: `${item.progress}%` }} /></span>
      </span>
      <small>{item.status}</small>
      {item.blob ? <button type="button" onClick={() => downloadBlob(item.blob!, item.outName || "image")} aria-label={t.download}><Download size={15} /></button> : null}
      <button type="button" disabled={busy} onClick={() => removeItem(item.id)} aria-label={t.remove}><Trash2 size={15} /></button>
    </div>)}
    <div className="pdf-actions">
      <button className="primary-button" disabled={!items.length || busy} onClick={() => void process()}>{busy ? <><LoaderCircle className="spin" size={15} />{t.wait}</> : t.start}</button>
      {busy ? <button className="secondary-button" onClick={() => { cancelRef.current = true; }}><XCircle size={15} />{t.cancel}</button> : null}
      <button className="primary-button" disabled={!items.some((item) => item.blob) || zipBusy} onClick={() => void downloadAll()}>{zipBusy ? <><LoaderCircle className="spin" size={15} />{t.wait}</> : <><FileArchive size={15} />{t.zip}</>}</button>
      <button className="secondary-button" disabled={!items.length || busy} onClick={clear}>{t.clear}</button>
    </div>
    {error ? <p className="image-error" role="alert">{error}</p> : null}
    <p className="calc-local-note">{t.local}</p>
  </div>;
}
