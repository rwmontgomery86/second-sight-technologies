import { ImageResponse } from "next/og";

export const alt = "Second Sight Technologies, digital products clearly imagined";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#f8f3e8",
          color: "#10283f",
          fontFamily: "Arial, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(#b9c0c6 1px, transparent 1px), linear-gradient(90deg, #b9c0c6 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            opacity: 0.38,
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", padding: "70px", width: "74%" }}>
          <div style={{ color: "#124ee8", fontSize: 22, letterSpacing: 6, marginBottom: 68 }}>
            INDEPENDENT PRODUCT STUDIO · WEB + IOS
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 108, lineHeight: 0.82, fontWeight: 800, letterSpacing: -6 }}>
            <span>SECOND SIGHT</span>
            <span>TECHNOLOGIES</span>
          </div>
          <div style={{ fontSize: 35, marginTop: 44 }}>Digital products, clearly imagined.</div>
        </div>
        <div style={{ position: "absolute", right: -50, top: 55, width: 500, height: 500, border: "4px solid #124ee8", borderRadius: "50%" }} />
        <div style={{ position: "absolute", right: 75, top: 180, width: 250, height: 250, border: "2px solid #f14f38", borderRadius: "50%" }} />
        <div style={{ position: "absolute", right: 197, top: 90, width: 2, height: 430, background: "#124ee8" }} />
        <div style={{ position: "absolute", right: -20, top: 304, width: 440, height: 2, background: "#124ee8" }} />
      </div>
    ),
    size,
  );
}
