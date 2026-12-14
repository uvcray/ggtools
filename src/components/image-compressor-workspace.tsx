"use client";

import { useEffect, useRef, useState } from "react";
import { Download, FileArchive, FilePlus2, LoaderCircle, Trash2, XCircle } from "lucide-react";
import {
  FILE_LIMITS,
  hasCommonImageSignature,
  validateImageDimensions,
  validateZipMetadata,
} from "@/lib/file-validation";

type Entry = {
  id: string;
  file: File;
  url: string;
  blob?: Blob;
  outName?: string;
  status: string;
};
type Props = { locale: "en" | "tr" | "ru" };

const words = {
  en: {
    upload: "Drop images or a ZIP file here, or click to choose",
    hint: "JPEG, PNG, WebP, GIF, BMP and ZIP archives. Animated GIFs use the first frame.",
    target: "Target size",
    force: "Process files already below the target",
    start: "Start compression",
    cancel: "Cancel processing",
    zip: "Download all as ZIP",
    clear: "Clear list",
    wait: "Processing…",
    pending: "Waiting",
    done: "Done",
    unsupported: "This format cannot be compressed in the browser while preserving its original format.",
    small: "Target not reached",
    failed: "Could not process this image",
    cancelled: "Cancelled",
    download: "Download",
    remove: "Remove",
    local: "All processing happens in your browser. Files are never uploaded.",
    error: "Could not read this file or ZIP archive. Check its format and size.",
  },
  tr: {
    upload: "Görselleri veya ZIP dosyasını buraya bırak ya da seç",
    hint: "JPEG, PNG, WebP, GIF, BMP ve ZIP arşivleri. Animasyonlu GIF'lerde ilk kare kullanılır.",
    target: "Hedef boyut",
    force: "Hedef boyutun altındaki dosyaları da işle",
    start: "Sıkıştırmayı başlat",
    cancel: "İşlemi iptal et",
    zip: "Tümünü ZIP indir",
    clear: "Listeyi temizle",
    wait: "İşleniyor…",
    pending: "Bekliyor",
    done: "Tamamlandı",
    unsupported: "Bu format, özgün biçimi korunarak tarayıcıda sıkıştırılamıyor.",
    small: "Hedef boyuta ulaşılamadı",
    failed: "Görsel işlenemedi",
    cancelled: "İptal edildi",
    download: "İndir",
    remove: "Kaldır",
    local: "Tüm işlemler tarayıcında yapılır. Dosyalar sunucuya yüklenmez.",
    error: "Dosya veya ZIP arşivi okunamadı. Formatını ve boyutunu kontrol et.",
  },
  ru: {
    upload: "Перетащите изображения или ZIP-файл сюда либо нажмите для выбора",
    hint: "JPEG, PNG, WebP, GIF, BMP и ZIP-архивы. Для GIF используется первый кадр.",
    target: "Целевой размер",
    force: "Обрабатывать файлы, которые уже меньше целевого размера",
    start: "Начать сжатие",
    cancel: "Отменить обработку",
    zip: "Скачать всё в ZIP",
    clear: "Очистить список",
    wait: "Обработка…",
    pending: "Ожидание",
    done: "Готово",
    unsupported: "Этот формат нельзя сжать в браузере с сохранением исходного формата.",
    small: "Целевой размер не достигнут",
    failed: "Не удалось обработать изображение",
    cancelled: "Отменено",
    download: "Скачать",
    remove: "Удалить",
    local: "Вся обработка выполняется в браузере. Файлы никуда не загружаются.",
    error: "Не удалось прочитать файл или ZIP-архив. Проверьте формат и размер.",
  },
};

const fmt = (n: number) =>
  n < 1048576 ? Math.round(n / 1024) + " KB" : (n / 1048576).toFixed(2) + " MB";
const imageTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/bmp"]);
const imageMimeByExtension: Record<string, string> = {
  jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp",
  gif: "image/gif", bmp: "image/bmp",
};
function imageMime(file: File) {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  return imageTypes.has(file.type) ? file.type : imageMimeByExtension[extension] ?? "";
}

function safeName(value: string) {
  return value.split(/[\\/]/).pop()?.replace(/[\u0000-\u001f]/g, "").trim() || "image.jpg";
}

async function decode(file: Blob) {
  const bitmap = await createImageBitmap(file);
  const valid = validateImageDimensions(bitmap.width, bitmap.height);
  if (!valid.ok) {
    bitmap.close();
    throw new Error("image-pixels");
  }
  return bitmap;
}

async function encode(bitmap: ImageBitmap, scale: number, quality: number, mime: string) {
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("canvas");
  context.imageSmoothingQuality = "high";
  context.drawImage(bitmap, 0, 0, width, height);
  try {
    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("encode"))), mime, quality);
    });
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10000);
}

export function ImageCompressorWorkspace({ locale }: Props) {
  const t = words[locale];
  const [items, setItems] = useState<Entry[]>([]);
  const itemsRef = useRef<Entry[]>([]);
  const cancelRef = useRef(false);
  const [target, setTarget] = useState(6);
  const [force, setForce] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => () => itemsRef.current.forEach((item) => URL.revokeObjectURL(item.url)), []);

  const add = async (incoming: FileList | File[]) => {
    setError("");
    const pending: Entry[] = [];
    let pendingBytes = items.reduce((sum, item) => sum + item.file.size, 0);
    try {
      for (const file of Array.from(incoming)) {
        if (file.name.toLowerCase().endsWith(".zip") || file.type === "application/zip" || file.type === "application/x-zip-compressed") {
          if (file.size <= 0 || file.size > FILE_LIMITS.zipBytes) throw new Error("zip-size");
          const JSZip = (await import("jszip")).default;
          const archive = await JSZip.loadAsync(file);
          const entries = Object.values(archive.files).filter((entry) => !entry.dir);
          const expanded = entries.reduce(
            (sum, entry) =>
              sum + Number((entry as unknown as { _data?: { uncompressedSize?: number } })._data?.uncompressedSize ?? 0),
            0,
          );
          if (!validateZipMetadata(file, entries.length, expanded).ok) throw new Error("zip-limits");
          const images = entries.filter((entry) => /\.(jpe?g|png|webp|gif|bmp)$/i.test(entry.name));
          if (images.length > FILE_LIMITS.zipImageEntries) throw new Error("zip-count");

          for (const entry of images) {
            const blob = await entry.async("blob");
            if (blob.size <= 0 || blob.size > FILE_LIMITS.imageBytes || !(await hasCommonImageSignature(blob))) {
              throw new Error("image-signature");
            }
            const bitmap = await decode(blob);
            bitmap.close();
            const fileName = safeName(entry.name);
            const extension = fileName.split(".").pop()?.toLowerCase() ?? "";
            const extracted = new File([blob], fileName, { type: imageMimeByExtension[extension] ?? blob.type });
            pendingBytes += extracted.size;
            pending.push({
              id: crypto.randomUUID(),
              file: extracted,
              url: URL.createObjectURL(extracted),
              status: t.pending,
            });
          }
        } else {
          const resolvedType = imageMime(file);
          if (!resolvedType || file.size <= 0 || file.size > FILE_LIMITS.imageBytes) {
            throw new Error("image-type");
          }
          if (!(await hasCommonImageSignature(file))) throw new Error("image-signature");
          const bitmap = await decode(file);
          bitmap.close();
          pendingBytes += file.size;
          const normalizedFile = file.type === resolvedType ? file : new File([file], file.name, { type: resolvedType });
          pending.push({
            id: crypto.randomUUID(),
            file: normalizedFile,
            url: URL.createObjectURL(normalizedFile),
            status: t.pending,
          });
        }
        if (items.length + pending.length > FILE_LIMITS.zipImageEntries || pendingBytes > FILE_LIMITS.zipExpandedBytes) {
          throw new Error("queue-limits");
        }
      }
      setItems((current) => [...current, ...pending]);
    } catch {
      pending.forEach((item) => URL.revokeObjectURL(item.url));
      setError(t.error);
    }
  };

  const updateStatus = (id: string, status: string, blob?: Blob, outName?: string) => {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, status, ...(blob ? { blob, outName } : {}) } : item)),
    );
  };

  const process = async () => {
    if (!items.length || busy) return;
    cancelRef.current = false;
    setBusy(true);
    setError("");
    const safeTarget = Number.isFinite(target) ? Math.min(100, Math.max(0.2, target)) : 6;
    const targetBytes = safeTarget * 1048576;

    try {
      for (const item of items) {
        if (cancelRef.current) break;
        if (item.blob) continue;
        updateStatus(item.id, t.wait);
        let bitmap: ImageBitmap | null = null;
        try {
          if (item.file.size <= targetBytes && !force) {
            updateStatus(item.id, t.done, item.file, item.file.name);
            continue;
          }
          const sourceMime = imageMime(item.file);
          if (sourceMime === "image/gif" || sourceMime === "image/bmp") {
            updateStatus(item.id, t.unsupported);
            continue;
          }
          const outputMime = sourceMime;
          const outputExtension = sourceMime === "image/jpeg" ? "jpg" : sourceMime === "image/png" ? "png" : "webp";
          bitmap = await decode(item.file);
          let scale = 1;
          let best: Blob | null = null;

          for (let attempt = 0; attempt < 7 && !best && !cancelRef.current; attempt++) {
            let low = 0.3;
            let high = 0.95;
            let candidate: Blob | null = null;
            for (let iteration = 0; iteration < 6 && !cancelRef.current; iteration++) {
              const quality = (low + high) / 2;
              const output = await encode(bitmap, scale, quality, outputMime);
              if (output.size <= targetBytes) {
                candidate = output;
                low = quality;
              } else {
                high = quality;
              }
            }
            if (candidate) best = candidate;
            else scale *= 0.8;
          }

          if (cancelRef.current) {
            updateStatus(item.id, t.cancelled);
          } else if (best) {
            updateStatus(item.id, t.done, best, safeName(item.file.name).replace(/\.[^.]+$/, "") + "." + outputExtension);
          } else {
            const smallest = await encode(bitmap, scale, 0.3, outputMime);
            updateStatus(
              item.id,
              t.small,
              smallest,
              safeName(item.file.name).replace(/\.[^.]+$/, "") + ".webp",
            );
          }
        } catch {
          updateStatus(item.id, t.failed);
        } finally {
          bitmap?.close();
        }
      }
    } finally {
      setBusy(false);
    }
  };

  const downloadAll = async () => {
    const ready = items.filter((item) => item.blob);
    if (!ready.length) return;
    const JSZip = (await import("jszip")).default;
    const archive = new JSZip();
    ready.forEach((item, index) => {
      const base = safeName(item.outName || item.file.name);
      archive.file(`${String(index + 1).padStart(2, "0")}-${base}`, item.blob!);
    });
    const blob = await archive.generateAsync({ type: "blob" });
    downloadBlob(blob, "ggtools-compressed-images.zip");
  };

  const removeItem = (id: string) => {
    const item = items.find((entry) => entry.id === id);
    if (item) URL.revokeObjectURL(item.url);
    setItems((current) => current.filter((entry) => entry.id !== id));
  };

  const clear = () => {
    cancelRef.current = true;
    items.forEach((item) => URL.revokeObjectURL(item.url));
    setItems([]);
  };

  return (
    <div className="workspace-card image-workspace">
      <div
        role="button"
        tabIndex={busy ? -1 : 0}
        aria-label={t.upload}
        className={`pdf-upload image-compressor-upload${isDragging ? " is-dragging" : ""}`}
        onKeyDown={(event) => { if (!busy && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); event.currentTarget.querySelector<HTMLInputElement>('input[type="file"]')?.click(); } }}
        onDragEnterCapture={(event) => { event.preventDefault(); event.stopPropagation(); if (!busy) setIsDragging(true); }}
        onDragOverCapture={(event) => { event.preventDefault(); event.stopPropagation(); if (!busy) event.dataTransfer.dropEffect = "copy"; }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsDragging(false);
        }}
        onDropCapture={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setIsDragging(false);
          if (!busy && event.dataTransfer.files.length) void add(event.dataTransfer.files);
        }}
      >
        <FilePlus2 size={26} />
        <strong>{t.upload}</strong>
        <span>{t.hint}</span>
        <input
          type="file"
          multiple
          accept="image/*,.zip,application/zip,application/x-zip-compressed"
          disabled={busy}
          onChange={(event) => {
            if (event.target.files) void add(event.target.files);
            event.currentTarget.value = "";
          }}
        />
      </div>
      <div className="pdf-settings">
        <label>
          {t.target} (MB)
          <input
            type="number"
            min="0.2"
            max="100"
            step="0.5"
            value={target}
            disabled={busy}
            onChange={(event) => setTarget(Number(event.target.value))}
          />
        </label>
        <label className="image-check">
          <input type="checkbox" checked={force} disabled={busy} onChange={(event) => setForce(event.target.checked)} />
          {t.force}
        </label>
      </div>
      {items.map((item) => (
        <div className="pdf-file-row" key={item.id}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.url} alt="" width="42" height="42" style={{ objectFit: "cover", borderRadius: 6 }} />
          <span>
            {item.file.name}
            <small style={{ display: "block" }}>
              {fmt(item.file.size)}
              {item.blob ? " → " + fmt(item.blob.size) : ""}
            </small>
          </span>
          <small>{item.status}</small>
          {item.blob ? (
            <button type="button" onClick={() => downloadBlob(item.blob!, item.outName || "image.jpg")} aria-label={t.download}>
              <Download size={15} />
            </button>
          ) : null}
          <button type="button" disabled={busy} onClick={() => removeItem(item.id)} aria-label={t.remove}>
            <Trash2 size={15} />
          </button>
        </div>
      ))}
      <div className="pdf-actions">
        <button className="primary-button" disabled={!items.length || busy} onClick={() => void process()}>
          {busy ? <><LoaderCircle className="spin" size={15} />{t.wait}</> : t.start}
        </button>
        {busy ? (
          <button className="secondary-button" onClick={() => { cancelRef.current = true; }}>
            <XCircle size={15} />{t.cancel}
          </button>
        ) : null}
        <button className="primary-button" disabled={!items.some((item) => item.blob)} onClick={() => void downloadAll()}>
          <FileArchive size={15} />{t.zip}
        </button>
        <button className="secondary-button" disabled={!items.length || busy} onClick={clear}>{t.clear}</button>
      </div>
      {error ? <p className="image-error" role="alert">{error}</p> : null}
      <p className="calc-local-note">{t.local}</p>
    </div>
  );
}
