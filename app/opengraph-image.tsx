import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/app/lib/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Link preview shown when the site is shared. Generated once at build time
 * from the site's own colours and the original profile picture (/pic.png,
 * embedded as-is with no filters).
 */
export default async function OpengraphImage() {
  const portrait = await readFile(join(process.cwd(), "public", "pic.png"));
  const portraitSrc = `data:image/png;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 88px",
          background: "#0B0618",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 22,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: "#C4B5FD",
            }}
          >
            <div style={{ width: 40, height: 2, background: "#A78BFA", marginRight: 18 }} />
            {site.role}
          </div>
          <div style={{ marginTop: 26, fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>
            {site.name}
          </div>
          <div style={{ marginTop: 22, fontSize: 30, lineHeight: 1.4, color: "#D1D5DB" }}>
            {site.headline}
          </div>
        </div>
        <img
          src={portraitSrc}
          alt=""
          width={340}
          height={340}
          style={{ borderRadius: 9999, border: "4px solid #A78BFA" }}
        />
      </div>
    ),
    size,
  );
}
