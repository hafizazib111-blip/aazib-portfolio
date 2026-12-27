import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { shareImageSize } from "@/lib/page-metadata";

export const alt = site.shareCard.alt;
export const size = shareImageSize;
export const contentType = "image/png";

const photo = { width: 500, side: 988, left: -248, top: -26 };

const font = (family: string, file: string) =>
  readFile(join(process.cwd(), "node_modules", "@fontsource", family, "files", file));

export default async function OpenGraphImage() {
  const { shareCard } = site;
  const [image, medium, regular, semibold, heading] = await Promise.all([
    readFile(join(process.cwd(), "public", "images", "aazib.jpg")),
    font("geist-sans", "geist-sans-latin-500-normal.woff"),
    font("geist-sans", "geist-sans-latin-400-normal.woff"),
    font("geist-sans", "geist-sans-latin-600-normal.woff"),
    font("bricolage-grotesque", "bricolage-grotesque-latin-700-normal.woff"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#16201a",
          fontFamily: "Geist",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-start",
            paddingLeft: 64,
          }}
        >
          <div style={{ color: "#9dbb86", fontSize: 25, fontWeight: 500 }}>
            {shareCard.label}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 22,
              color: "#f4f1ea",
              fontFamily: "Bricolage",
              fontSize: 74,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -1.5,
            }}
          >
            {shareCard.name.map((row) => (
              <div key={row}>{row}</div>
            ))}
          </div>
          <div
            style={{
              marginTop: 26,
              color: "#e2dfd5",
              fontSize: 31,
              whiteSpace: "nowrap",
            }}
          >
            {shareCard.line}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 38,
              padding: "12px 28px",
              borderRadius: 999,
              background: "#9dbb86",
              color: "#16201a",
              fontSize: 27,
              fontWeight: 600,
            }}
          >
            {shareCard.address}
          </div>
        </div>
        <div
          style={{
            position: "relative",
            display: "flex",
            width: photo.width,
            height: "100%",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: photo.left,
              top: photo.top,
              width: photo.side,
              height: photo.side,
              backgroundImage: `url(data:image/jpeg;base64,${image.toString("base64")})`,
              backgroundSize: "100% 100%",
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: regular, weight: 400 },
        { name: "Geist", data: medium, weight: 500 },
        { name: "Geist", data: semibold, weight: 600 },
        { name: "Bricolage", data: heading, weight: 700 },
      ],
    },
  );
}
