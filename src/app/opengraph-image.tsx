import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "ggtools, useful browser-based tools";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "76px", background: "#080d18", color: "#f8fafc", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
        <div style={{ width: "72px", height: "72px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "20px", background: "#2563eb", fontSize: "38px", fontWeight: 800 }}>gg</div>
        <div style={{ fontSize: "42px", fontWeight: 700 }}>ggtools</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "900px" }}>
        <div style={{ display: "flex", flexDirection: "column", fontSize: "68px", lineHeight: 1.08, fontWeight: 750 }}><div>Useful tools.</div><div>Less busywork.</div></div>
        <div style={{ fontSize: "28px", color: "#a7b3c7" }}>Private, practical utilities that run in your browser.</div>
      </div>
      <div style={{ display: "flex", fontSize: "22px", color: "#7dd3fc" }}>PDF · Images · Calculators · Developer tools</div>
    </div>,
    { ...size }
  );
}
