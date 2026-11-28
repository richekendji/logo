import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "Logobeas — Logo design and brand identity studio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpengraphImage() {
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
          backgroundColor: "#070708",
          backgroundImage:
            "radial-gradient(900px 520px at 82% 8%, rgba(124,92,255,0.3), rgba(7,7,8,0) 66%), radial-gradient(700px 420px at 8% 100%, rgba(243,212,166,0.09), rgba(7,7,8,0) 66%)",
          color: "#f3f1ec",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 54,
              height: 54,
              borderRadius: 15,
              border: "1px solid rgba(255,255,255,0.22)",
              backgroundColor: "rgba(255,255,255,0.05)",
              fontSize: 30,
              fontWeight: 700,
              color: "#d7caff",
            }}
          >
            b
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.03em" }}>
              Logobeas
            </div>
            <div style={{ fontSize: 13, letterSpacing: "0.2em", color: "#a6a3ad" }}>
              LOGO DESIGN & BRAND IDENTITY
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.03,
              letterSpacing: "-0.045em",
            }}
          >
            Your brand deserves a logo
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.03,
              letterSpacing: "-0.045em",
              color: "#d7caff",
            }}
          >
            that stands out.
          </div>
          <div
            style={{
              marginTop: 22,
              fontSize: 22,
              lineHeight: 1.5,
              color: "#a6a3ad",
              maxWidth: 660,
            }}
          >
            Unique, professional logo designs that help businesses build a memorable
            identity.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 22,
            fontSize: 17,
            color: "#a6a3ad",
          }}
        >
          <div style={{ display: "flex" }}>{site.domain}</div>
          <div style={{ display: "flex", color: "#d7caff" }}>
            Logo packages from $50
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
