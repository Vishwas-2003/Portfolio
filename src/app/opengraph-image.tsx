import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const dynamic = "force-static";
export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#080d18", color: "#eef2f9" }}>
        <div style={{ fontSize: 30, color: "#4cc9f0" }}>{profile.title}</div>
        <div style={{ fontSize: 76, marginTop: 20 }}>{profile.name}</div>
        <div style={{ fontSize: 32, marginTop: 30, color: "#9aa7bd" }}>Backend engineering · .NET · SQL · Azure · applied GenAI</div>
      </div>
    ),
    size,
  );
}
