import { ImageResponse } from "next/og";
import { profile } from "@/data";

export const alt = "Jawad Achraf — Software Developer";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const ROLE = "Software Developer";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#1e1e1e",
          padding: "64px 72px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            background: "#252526",
            border: "1px solid #3c3c3c",
            borderRadius: "18px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "#2d2d2d",
              borderBottom: "1px solid #3c3c3c",
              padding: "20px 28px",
            }}
          >
            <div style={{ display: "flex", width: 15, height: 15, borderRadius: 15, background: "#ff5f57", marginRight: 11 }} />
            <div style={{ display: "flex", width: 15, height: 15, borderRadius: 15, background: "#febc2e", marginRight: 11 }} />
            <div style={{ display: "flex", width: 15, height: 15, borderRadius: 15, background: "#28c840" }} />
            <div style={{ display: "flex", marginLeft: 24, color: "#858585", fontSize: 24 }}>profile.json</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", padding: "44px 52px" }}>
            <div style={{ display: "flex", color: "#6a9955", fontSize: 28, marginBottom: 20 }}>
              {"// Hello, World!"}
            </div>
            <div style={{ display: "flex", fontSize: 46, marginBottom: 14 }}>
              <span style={{ color: "#569cd6" }}>const&nbsp;</span>
              <span style={{ color: "#4ec9b0" }}>developer&nbsp;</span>
              <span style={{ color: "#ffffff" }}>=&nbsp;</span>
              <span style={{ color: "#ce9178" }}>&quot;{profile.name}&quot;</span>
            </div>
            <div style={{ display: "flex", fontSize: 46 }}>
              <span style={{ color: "#c586c0" }}>type&nbsp;</span>
              <span style={{ color: "#4ec9b0" }}>Role&nbsp;</span>
              <span style={{ color: "#ffffff" }}>=&nbsp;</span>
              <span style={{ color: "#ce9178" }}>&quot;{ROLE}&quot;</span>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", marginTop: 30, fontSize: 26, color: "#858585" }}>
          <span style={{ color: "#569cd6" }}>&gt;_&nbsp;</span>
          <span>jawad.achraf · Casablanca, Morocco</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
