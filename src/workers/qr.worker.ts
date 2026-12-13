import QRCode from "qrcode";

type QrRequest = { id: number; text: string; size: number };
type QrResponse = { id: number; ok: true; svg: string } | { id: number; ok: false };

self.onmessage = async (event: MessageEvent<QrRequest>) => {
  const { id, text, size } = event.data;
  try {
    const svg = await QRCode.toString(text, { type: "svg", width: size, margin: 2, errorCorrectionLevel: "M" });
    self.postMessage({ id, ok: true, svg } satisfies QrResponse);
  } catch {
    self.postMessage({ id, ok: false } satisfies QrResponse);
  }
};
