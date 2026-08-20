import { ImageResponse } from "next/og";

export const alt = "GitHub · The future of building happens together";
export const size = { width: 1200, height: 630 };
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
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(120% 90% at 50% -10%, #000240 0%, #0a0a2e1f 34%, #000000 62%), #000000",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <svg
          width="110"
          height="110"
          viewBox="0 0 16 16"
          fill="#ffffff"
          style={{ marginBottom: 40 }}
        >
          <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.07-2.12 0 0-.66-.21-2.2.82a7.68 7.68 0 0 0-2-.27c-.68 0-1.36.09-2 .27-1.54-1.02-2.2-.82-2.2-.82-.43 1.1-.15 1.92-.07 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.45.2-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
        </svg>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 700, textAlign: "center", maxWidth: 900, lineHeight: 1.1 }}>
          The future of building happens together
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#a4aea6", marginTop: 24 }}>
          Developers, agents, and code on one platform.
        </div>
      </div>
    ),
    size,
  );
}
