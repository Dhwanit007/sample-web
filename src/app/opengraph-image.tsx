import { ImageResponse } from "next/og";
import { AGENCY_CONFIG } from "@/data/agency";

export const alt = `${AGENCY_CONFIG.brandFullName} — Custom Web & SaaS Engineering Agency`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "radial-gradient(circle at 80% 15%, rgba(56,189,248,0.22), transparent 45%), radial-gradient(circle at 20% 85%, rgba(139,92,246,0.18), transparent 45%), #06070a",
          color: "#f4f6fb",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "24px",
            fontWeight: 700,
            letterSpacing: "0.18em",
            color: "#e2e8f0",
          }}
        >
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.25)",
              background: "rgba(56,189,248,0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#7dd3fc",
              fontSize: "18px",
            }}
          >
            S
          </div>
          {AGENCY_CONFIG.brandName}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              maxWidth: "920px",
            }}
          >
            Custom Web Platforms &amp; Scalable SaaS Engineering.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#9aa4b8",
              maxWidth: "820px",
            }}
          >
            Full-stack Next.js, TypeScript APIs, headless commerce, and
            cloud-native delivery.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#7dd3fc",
          }}
        >
          <span>{AGENCY_CONFIG.brandFullName}</span>
          <span style={{ color: "#9aa4b8" }}>{AGENCY_CONFIG.contact.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
