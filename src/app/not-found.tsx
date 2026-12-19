import Link from "next/link";
export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "70vh",
        display: "grid",
        placeContent: "center",
        gap: "16px",
        padding: "32px",
        textAlign: "center",
      }}
    >
      <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: ".16em" }}>404</p>
      <h1 style={{ fontSize: "clamp(32px,6vw,56px)", margin: 0 }}>Page not found</h1>
      <p style={{ color: "#98a6bc" }}>The page you are looking for does not exist.</p>
      <Link href="/en/tools">Browse all tools</Link>
    </main>
  );
}
