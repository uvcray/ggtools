import QRCode from "qrcode";

type QrRequest = { id: number; text: string; size: number };
type QrResponse = { id: number; ok: true; svg: string } | { id: number; ok: false };
const workerScope = self as unknown as {
  onmessage: ((event: MessageEvent<QrRequest>) => void) | null;
  postMessage: (message: QrResponse) => void;
};

workerScope.onmessage = async (event) => {
  const { id, text, size } = event.data;
  try {
    const svg = await QRCode.toString(text, {
      type: "svg",
      width: size,
      margin: 2,
      errorCorrectionLevel: "M",
    });
    workerScope.postMessage({ id, ok: true, svg });
  } catch {
    workerScope.postMessage({ id, ok: false });
  }
};
