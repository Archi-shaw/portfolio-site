import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the navbar's "AS" mark on the site background. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0B0618",
        }}
      >
        <div
          style={{
            width: 132,
            height: 132,
            borderRadius: 30,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(90deg, #C084FC, #F472B6, #A855F7)",
            color: "#000",
            fontSize: 60,
            fontWeight: 700,
          }}
        >
          AS
        </div>
      </div>
    ),
    size,
  );
}
