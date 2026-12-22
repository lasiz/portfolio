import { ImageResponse } from "next/og";
import { profile } from "@/constant/profile";

export const alt = `${profile.name} - ${profile.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const name = profile.name.toUpperCase().replace(" ", "\n");
  const base = { fontSize: 150, fontWeight: 900, letterSpacing: -6, lineHeight: 0.92, whiteSpace: "pre" } as const;
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b0b0a",
          padding: "72px",
          color: "#ecebe4",
          fontFamily: "Helvetica, Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, color: "#8f8f86" }}>
          {profile.location.toUpperCase()} · SINCE {profile.experienceSince}
        </div>
        <div style={{ display: "flex", position: "relative", height: 300 }}>
          <div style={{ ...base, position: "absolute", left: -6, top: 0, color: "#ff2d55", display: "flex" }}>{name}</div>
          <div style={{ ...base, position: "absolute", left: 6, top: 0, color: "#00e5ff", display: "flex" }}>{name}</div>
          <div style={{ ...base, position: "absolute", left: 0, top: 0, display: "flex" }}>{name}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, fontWeight: 600 }}>
          <span>{profile.jobTitle}</span>
          <span style={{ color: "#8f8f86" }}>{profile.siteUrl.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
