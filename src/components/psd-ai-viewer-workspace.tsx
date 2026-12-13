"use client";

import { useEffect, useState } from "react";
import { FilePlus2 } from "lucide-react";
import { FILE_LIMITS, hasPdfSignature, validateImageDimensions, validatePdfPageCount } from "@/lib/file-validation";

type Props = { locale: "en" | "tr" | "ru" };
const words = {
  en: {
    choose: "Choose a PSD or AI file",
    hint: "PSD files and PDF-compatible Illustrator AI files.",
    unsupported: "This AI file does not contain an embedded PDF preview, or the PSD could not be decoded.",
    size: "Choose a file smaller than 100 MB with a supported preview.",
    local: "The file is processed locally in your browser.",
    loading: "Loading preview…",
  },
  tr: {
    choose: "PSD veya AI dosyası seç",
    hint: "PSD dosyaları ve PDF önizlemesi içeren Illustrator AI dosyaları.",
    unsupported: "AI dosyasında gömülü PDF önizlemesi yok veya PSD çözümlenemedi.",
    size: "100 MB altında ve desteklenen önizleme biçiminde bir dosya seç.",
    local: "Dosya tarayıcında yerel olarak işlenir.",
    loading: "Önizleme yükleniyor…",
  },
  ru: {
    choose: "Выберите файл PSD или AI",
    hint: "Файлы PSD и AI Illustrator с совместимым PDF-предпросмотром.",
    unsupported: "В файле AI нет встроенного PDF-предпросмотра или файл PSD не удалось декодировать.",
    size: "Выберите файл размером до 100 МБ с поддерживаемым предпросмотром.",
    local: "Файл обрабатывается локально в браузере.",
    loading: "Загрузка предпросмотра…",
  },
};

async function canvasBlob(canvas: HTMLCanvasElement) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("preview-encode"))), "image/png");
  });
}

function isPsdSignature(bytes: Uint8Array) {
  return bytes.length >= 4 && bytes[0] === 0x38 && bytes[1] === 0x42 && bytes[2] === 0x50 && bytes[3] === 0x53;
}

export function PsdAiViewerWorkspace({ locale }: Props) {
  const t = words[locale];
  const [name, setName] = useState("");
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  const load = async (file?: File) => {
    if (!file) return;
    setName(file.name);
    setPreview("");
    setError("");
    if (file.size <= 0 || file.size > 100 * 1024 * 1024) {
      setError(t.size);
      return;
    }

    setBusy(true);
    try {
      const extension = file.name.toLowerCase().split(".").pop();
      let imageBlob: Blob;

      if (extension === "psd") {
        const signature = new Uint8Array(await file.slice(0, 4).arrayBuffer());
        if (!isPsdSignature(signature)) throw new Error("psd-signature");
        const { readPsd } = await import("ag-psd");
        const psd = readPsd(await file.arrayBuffer(), {
          skipLayerImageData: true,
          totalMemoryLimit: 256 * 1024 * 1024,
        });
        const canvas = psd.canvas;
        if (!canvas || !validateImageDimensions(canvas.width, canvas.height).ok) throw new Error("psd-preview");
        imageBlob = await canvasBlob(canvas);
      } else if (extension === "ai") {
        if (!(await hasPdfSignature(file))) throw new Error("ai-preview");
        const bytes = new Uint8Array(await file.arrayBuffer());
        const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/legacy/build/pdf.worker.min.mjs",
          import.meta.url,
        ).toString();
        const pdf = await pdfjs.getDocument({ data: bytes }).promise;
        try {
          if (!validatePdfPageCount(pdf.numPages).ok) throw new Error("ai-pages");
          const page = await pdf.getPage(1);
          const viewport = page.getViewport({ scale: 1.4 });
          if (!validateImageDimensions(Math.ceil(viewport.width), Math.ceil(viewport.height)).ok) {
            page.cleanup();
            throw new Error("ai-pixels");
          }
          const canvas = document.createElement("canvas");
          canvas.width = Math.ceil(viewport.width);
          canvas.height = Math.ceil(viewport.height);
          try {
            const context = canvas.getContext("2d");
            if (!context) throw new Error("canvas");
            await page.render({ canvasContext: context, viewport }).promise;
            imageBlob = await canvasBlob(canvas);
          } finally {
            canvas.width = 0;
            canvas.height = 0;
            page.cleanup();
          }
        } finally {
          await pdf.destroy();
        }
      } else {
        throw new Error("file-type");
      }

      setPreview(URL.createObjectURL(imageBlob));
    } catch {
      setError(t.unsupported);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="workspace-card image-workspace">
      <label className="image-upload">
        <FilePlus2 size={26} />
        <strong>{name || t.choose}</strong>
        <span>{t.hint}</span>
        <input
          type="file"
          accept=".psd,.ai,application/postscript,application/pdf"
          disabled={busy}
          onChange={(event) => {
            void load(event.target.files?.[0]);
            event.currentTarget.value = "";
          }}
        />
      </label>
      {busy ? <p role="status">{t.loading}</p> : null}
      {preview ? (
        <div className="image-preview-frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt={name} style={{ maxWidth: "100%", maxHeight: 600, objectFit: "contain" }} />
        </div>
      ) : null}
      {error ? <p className="image-error" role="alert">{error}</p> : null}
      <p className="calc-local-note">{t.local}</p>
    </div>
  );
}
