import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { shareImageSize } from "@/lib/page-metadata";

export const alt = `${site.name}: ${site.roles} ${site.title}`;
export const size = shareImageSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F4F1EA",
          color: "#16201A",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ color: "#4A544D", fontSize: 24 }}>{site.roles}</div>
        <div style={{ fontSize: 72, fontWeight: 700, maxWidth: 950 }}>
          {site.name}
        </div>
        <div style={{ color: "#4D6B3C", fontSize: 28 }}>{site.title}</div>
      </div>
    ),
    size,
  );
}
