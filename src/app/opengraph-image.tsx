import { ImageResponse } from "next/og";
import { PROFILE } from "@/lib/data";

export const alt = `${PROFILE.name} — ${PROFILE.title}`;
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
          padding: "64px 72px",
          backgroundColor: "#07080a",
          backgroundImage:
            "radial-gradient(circle at 82% 18%, rgba(56, 189, 248, 0.16), transparent 46%)",
          color: "#f4f5f7",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", fontSize: "22px", color: "#38bdf8", fontWeight: 600 }}>
            {`${PROFILE.currentRole} · ${PROFILE.currentCompany}`}
          </div>
          <div style={{ display: "flex", fontSize: "20px", color: "#b0b7c6" }}>
            {`${PROFILE.location} · ${PROFILE.yearsExperience}`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "72px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            {PROFILE.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "30px",
              lineHeight: 1.35,
              color: "#b0b7c6",
              maxWidth: "960px",
            }}
          >
            Full Stack Software Engineer — TypeScript, Next.js, Go, NestJS, FastAPI, RAG &amp; AWS
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "32px",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "28px",
            fontSize: "22px",
            color: "#f4f5f7",
          }}
        >
          <div style={{ display: "flex", gap: "8px" }}>
            <span style={{ color: "#38bdf8", fontWeight: 700 }}>~70%</span>
            <span style={{ color: "#b0b7c6" }}>UI Dev Saved</span>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <span style={{ color: "#fbbf24", fontWeight: 700 }}>30%</span>
            <span style={{ color: "#b0b7c6" }}>AWS Cost Cut</span>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <span style={{ color: "#34d399", fontWeight: 700 }}>800+ / &lt;4h</span>
            <span style={{ color: "#b0b7c6" }}>LLM Extraction</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
